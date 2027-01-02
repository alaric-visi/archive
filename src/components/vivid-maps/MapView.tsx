import 'ol/ol.css';

import { useEffect, useRef, useState, useCallback } from 'react';
import type Feature from 'ol/Feature';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import XYZ from 'ol/source/XYZ';
import TileWMS from 'ol/source/TileWMS';
import VectorSource from 'ol/source/Vector';
import KML from 'ol/format/KML';
import { fromLonLat, toLonLat } from 'ol/proj';
import { defaults as defaultControls } from 'ol/control';
import { Style, Stroke, Fill, Circle as CircleStyle } from 'ol/style';
import ImageLayer from 'ol/layer/Image';
import Static from 'ol/source/ImageStatic';

const DYNAMIC_EARTH_KMZ = '/kmz/dynamic_earth_kmz_file.v2.kmz';

const isPoint = (feature: Feature) => feature.getGeometry()?.getType() === 'Point';
const nameOf = (feature: Feature): string => feature.get('name') || '';

const isPlateBoundary = (feature: Feature) => {
    const type = feature.getGeometry()?.getType();
    return Boolean(type && (type.includes('Line') || type === 'GeometryCollection'));
};
// Earthquakes are named by magnitude or by year.
const isQuake = (feature: Feature) => isPoint(feature) && /Magnitude|^\d{4}$|^M /.test(nameOf(feature));
// What is left once quakes, the "OTF" and "OSR" markers and seafloor age labels ("20 Ma") are taken out.
const isVolcano = (feature: Feature) =>
    isPoint(feature) && !isQuake(feature) && !/^OTF|^OSR|\d+\s?Ma$/.test(nameOf(feature));

/** One kind of feature from the Dynamic Earth KMZ (a zipped KML file), loaded when its layer is first shown. */
function dynamicEarthSource(keep: (feature: Feature) => boolean, extractStyles = false): VectorSource {
    const format = new KML({ extractStyles });
    return new VectorSource({
        format,
        loader: async (_extent, _resolution, projection) => {
            const response = await fetch(DYNAMIC_EARTH_KMZ);
            const { default: JSZip } = await import('jszip');
            const zip = await JSZip.loadAsync(await response.arrayBuffer());
            const [kmlFile] = zip.file(/\.kml$/);
            // Icon styles point at images on other sites that refuse to load here.
            const kml = (await kmlFile.async('text')).replace(/<IconStyle>[\s\S]*?<\/IconStyle>/g, '');
            return format.readFeatures(kml, { dataProjection: 'EPSG:4326', featureProjection: projection }).filter(keep);
        },
    });
}

/** A picture of the whole world from the Age of Earth's Lithosphere set. Only fetched once its layer is shown. */
function lithosphereLayer(picture: string): ImageLayer<Static> {
    return new ImageLayer({
        source: new Static({ url: `/kmz/lithosphere-${picture}.webp`, imageExtent: [-180, -90, 180, 90], projection: 'EPSG:4326' }),
        opacity: 0.7,
        visible: false,
        zIndex: 25,
    });
}

interface MapViewProps {
    activeOverlays: string[];
    layerOpacity?: Record<string, number>;
    onCoordinateChange: (coords: { lat: number; lng: number; zoom: number }) => void;
    flyToLocation?: { lat: number; lng: number; zoom: number } | null;
}

const MapView = ({ activeOverlays, layerOpacity, onCoordinateChange, flyToLocation }: MapViewProps) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const mapRef = useRef<Map | null>(null);
    const [overlayLayers, setOverlayLayers] = useState<Record<string, TileLayer<XYZ | TileWMS> | VectorLayer<VectorSource> | ImageLayer<Static>>>({});

    // Create overlay layer configurations
    const createOverlayLayers = useCallback(() => {
        return {
            lithosphere_ocean_contours: lithosphereLayer('contours'),
            lithosphere_ocean_rainbow: lithosphereLayer('rainbow'),
            lithosphere_continental: lithosphereLayer('continental'),
            // Demographics & Human Activity - using NASA GIBS and reliable public tiles
            nightlights: new TileLayer({
                source: new XYZ({
                    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png',
                    attributions: '© NASA Black Marble',
                    maxZoom: 8,
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.9,
                visible: false,
                zIndex: 15,
            }),
            // GPW Population Density from SEDAC/NASA
            population: new TileLayer({
                source: new XYZ({
                    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/GPW_Population_Density_2020/default/2020-01-01/GoogleMapsCompatible_Level7/{z}/{y}/{x}.png',
                    attributions: '© NASA SEDAC',
                    maxZoom: 7,
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.7,
                visible: false,
                zIndex: 14,
            }),
            // Human footprint / Land use
            landuse: new TileLayer({
                source: new XYZ({
                    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_Land_Surface_Temp_Day/default/2024-01-01/GoogleMapsCompatible_Level7/{z}/{y}/{x}.png',
                    attributions: '© NASA MODIS',
                    maxZoom: 7,
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.6,
                visible: false,
                zIndex: 13,
            }),
            // Weather Overlays
            weather: new TileLayer({
                source: new XYZ({
                    // Backend function proxy
                    url: '/api/weather-tile?layer=clouds_new&z={z}&x={x}&y={y}',
                    attributions: '© OpenWeatherMap',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.6,
                visible: false,
                zIndex: 20,
            }),
            precipitation: new TileLayer({
                source: new XYZ({
                    // Backend function proxy
                    url: '/api/weather-tile?layer=precipitation_new&z={z}&x={x}&y={y}',
                    attributions: '© OpenWeatherMap',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.7,
                visible: false,
                zIndex: 21,
            }),
            temperature: new TileLayer({
                source: new XYZ({
                    // Backend function proxy
                    url: '/api/weather-tile?layer=temp_new&z={z}&x={x}&y={y}',
                    attributions: '© OpenWeatherMap',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.6,
                visible: false,
                zIndex: 22,
            }),
            wind: new TileLayer({
                source: new XYZ({
                    // Backend function proxy
                    url: '/api/weather-tile?layer=wind_new&z={z}&x={x}&y={y}',
                    attributions: '© OpenWeatherMap',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.5,
                visible: false,
                zIndex: 23,
            }),
            // Terrain & Imagery
            terrain: new TileLayer({
                source: new XYZ({
                    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}',
                    attributions: '© Esri',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.5,
                visible: false,
                zIndex: 5,
            }),
            satellite: new TileLayer({
                source: new XYZ({
                    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
                    attributions: '© Esri',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 3,
            }),
            // Air Quality
            aqi: new TileLayer({
                source: new XYZ({
                    url: '/api/air-quality-tile?aqi=usepa-aqi&z={z}&x={x}&y={y}',
                    attributions: '© AQICN',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 25,
            }),
            pm25: new TileLayer({
                source: new XYZ({
                    url: '/api/air-quality-tile?aqi=usepa-pm25&z={z}&x={x}&y={y}',
                    attributions: '© AQICN',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 26,
            }),
            ozone: new TileLayer({
                source: new XYZ({
                    url: '/api/air-quality-tile?aqi=usepa-o3&z={z}&x={x}&y={y}',
                    attributions: '© AQICN',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 27,
            }),
            // ISRIC Soil Data (WMS)
            soc: new TileLayer({
                source: new TileWMS({
                    url: 'https://maps.isric.org/mapserv?map=/map/soc.map',
                    params: { 'LAYERS': 'soc_0-5cm_mean', 'TILED': true },
                    attributions: '© ISRIC SoilGrids',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.7,
                visible: false,
                zIndex: 10,
            }),
            clay: new TileLayer({
                source: new TileWMS({
                    url: 'https://maps.isric.org/mapserv?map=/map/clay.map',
                    params: { 'LAYERS': 'clay_0-5cm_mean', 'TILED': true },
                    attributions: '© ISRIC SoilGrids',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.7,
                visible: false,
                zIndex: 10,
            }),
            nitrogen: new TileLayer({
                source: new TileWMS({
                    url: 'https://maps.isric.org/mapserv?map=/map/nitrogen.map',
                    params: { 'LAYERS': 'nitrogen_0-5cm_mean', 'TILED': true },
                    attributions: '© ISRIC SoilGrids',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.7,
                visible: false,
                zIndex: 10,
            }),
            ph: new TileLayer({
                source: new TileWMS({
                    url: 'https://maps.isric.org/mapserv?map=/map/phh2o.map',
                    params: { 'LAYERS': 'phh2o_0-5cm_mean', 'TILED': true },
                    attributions: '© ISRIC SoilGrids',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.7,
                visible: false,
                zIndex: 10,
            }),
            // Ocean Data (NASA GIBS)
            sst: new TileLayer({
                source: new XYZ({
                    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/GHRSST_L4_MUR_Sea_Surface_Temperature/default/2023-01-01/GoogleMapsCompatible_Level7/{z}/{y}/{x}.png',
                    attributions: '© NASA GIBS',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.7,
                visible: false,
                zIndex: 12,
            }),
            // Dynamic Earth KMZ Layers - unzip and parse
            platebound: new VectorLayer({
                source: dynamicEarthSource(isPlateBoundary, true),
                opacity: 0.8,
                visible: false,
                zIndex: 30,
            }),
            seismicity: new VectorLayer({
                source: dynamicEarthSource(isQuake),
                style: new Style({
                    image: new CircleStyle({
                        radius: 3,
                        fill: new Fill({ color: '#ffcc00' }), // Yellow dots for earthquakes
                        stroke: new Stroke({ color: '#ffffff', width: 0.5 }),
                    }),
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 31,
            }),
            volcanoes: new VectorLayer({
                source: dynamicEarthSource(isVolcano),
                style: new Style({
                    image: new CircleStyle({
                        radius: 5,
                        fill: new Fill({ color: '#ff0000' }), // Red dots for volcanoes
                        stroke: new Stroke({ color: '#ffffff', width: 1 }),
                    }),
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 32,
            }),

        };
    }, []);

    useEffect(() => {
        if (!mapContainer.current || mapRef.current) return;

        // Base layers
        const darkBase = new TileLayer({
            source: new XYZ({
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
            }),
            zIndex: 1,
        });

        const darkReference = new TileLayer({
            source: new XYZ({
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
            }),
            zIndex: 2,
        });

        // Create overlay layers
        const overlays = createOverlayLayers();
        setOverlayLayers(overlays);

        // Initialize map
        const map = new Map({
            target: mapContainer.current,
            view: new View({
                center: fromLonLat([-0.1276, 51.5073]),
                zoom: 5,
                minZoom: 2,
                maxZoom: 18,
            }),
            layers: [darkBase, darkReference, ...Object.values(overlays)],
            controls: defaultControls({
                zoom: true,
                rotate: false,
                attribution: false,
            }),
        });

        // Update coordinates on map move
        map.on('moveend', () => {
            const view = map.getView();
            const center = view.getCenter();
            const zoom = view.getZoom();
            if (center && zoom !== undefined) {
                const [lng, lat] = toLonLat(center);
                onCoordinateChange({ lat, lng, zoom });
            }
        });

        // Initial coordinate update
        const view = map.getView();
        const center = view.getCenter();
        const zoom = view.getZoom();
        if (center && zoom !== undefined) {
            const [lng, lat] = toLonLat(center);
            onCoordinateChange({ lat, lng, zoom });
        }

        mapRef.current = map;

        return () => {
            map.setTarget(undefined);
            mapRef.current = null;
        };
    }, [createOverlayLayers, onCoordinateChange]);

    // Update overlay visibility when activeOverlays changes
    useEffect(() => {
        Object.entries(overlayLayers).forEach(([key, layer]) => {
            layer.setVisible(activeOverlays.includes(key));
        });
    }, [activeOverlays, overlayLayers]);

    // Fly to location when flyToLocation changes
    useEffect(() => {
        if (flyToLocation && mapRef.current) {
            const view = mapRef.current.getView();
            view.animate({
                center: fromLonLat([flyToLocation.lng, flyToLocation.lat]),
                zoom: flyToLocation.zoom,
                duration: 1000,
            });
        }

    }, [flyToLocation]);

    // Update layer opacity when layerOpacity changes
    useEffect(() => {
        if (!layerOpacity) return;
        Object.entries(layerOpacity).forEach(([id, opacity]) => {
            const layer = overlayLayers[id];
            if (layer) {
                layer.setOpacity(opacity);
            }
        });
    }, [layerOpacity, overlayLayers]);

    return (
        <div
            ref={mapContainer}
            // Lets the keyboard reach the map, which then moves with the arrow keys and zooms with + and -
            tabIndex={0}
            role="application"
            aria-label="Map. Use the arrow keys to move, and plus or minus to zoom."
            className="absolute inset-0 w-full h-full focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:z-10 focus-visible:after:border-2 focus-visible:after:border-ink"
            style={{ background: 'hsl(222 47% 6%)' }}
        />
    );
};

export default MapView;
