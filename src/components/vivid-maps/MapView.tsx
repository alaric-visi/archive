import { useEffect, useRef, useState, useCallback } from 'react';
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
import JSZip from 'jszip';
import { Style, Stroke, Fill, Circle as CircleStyle } from 'ol/style';
import ImageLayer from 'ol/layer/Image';
import Static from 'ol/source/ImageStatic';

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
                    url: '/.netlify/functions/weather-proxy?layer=clouds_new&z={z}&x={x}&y={y}',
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
                    url: '/.netlify/functions/weather-proxy?layer=precipitation_new&z={z}&x={x}&y={y}',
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
                    url: '/.netlify/functions/weather-proxy?layer=temp_new&z={z}&x={x}&y={y}',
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
                    url: '/.netlify/functions/weather-proxy?layer=wind_new&z={z}&x={x}&y={y}',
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
                    url: '/.netlify/functions/air-quality-proxy?aqi=usepa-aqi&z={z}&x={x}&y={y}',
                    attributions: '© AQICN',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 25,
            }),
            pm25: new TileLayer({
                source: new XYZ({
                    url: '/.netlify/functions/air-quality-proxy?aqi=usepa-pm25&z={z}&x={x}&y={y}',
                    attributions: '© AQICN',
                    crossOrigin: 'anonymous',
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 26,
            }),
            ozone: new TileLayer({
                source: new XYZ({
                    url: '/.netlify/functions/air-quality-proxy?aqi=usepa-o3&z={z}&x={x}&y={y}',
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
                source: new VectorSource({
                    format: new KML({ extractStyles: true }),
                    loader: async function (this: any, _extent, _resolution, projection) {
                        try {
                            const response = await fetch('/kmz/dynamic_earth_kmz_file.v2.kmz');
                            const arrayBuffer = await response.arrayBuffer();
                            const zip = await JSZip.loadAsync(arrayBuffer);
                            let kmlContent = null;
                            for (const filename in zip.files) {
                                if (filename.endsWith('.kml')) {
                                    kmlContent = await zip.files[filename].async('text');
                                    // Strip IconStyles to prevent CORS errors while keeping PolyStyles
                                    kmlContent = kmlContent.replace(/<IconStyle>[\s\S]*?<\/IconStyle>/g, '');
                                    break;
                                }
                            }
                            if (kmlContent) {
                                const kmlFormat = new KML({ extractStyles: true });
                                const features = kmlFormat.readFeatures(kmlContent, {
                                    dataProjection: 'EPSG:4326',
                                    featureProjection: projection,
                                });
                                // Filter for Lines only (Plate Boundaries)
                                const lineFeatures = features.filter(f => {
                                    const type = f.getGeometry()?.getType();
                                    return type && (type.includes('Line') || type === 'GeometryCollection');
                                });
                                console.log('Filtered Plate features:', lineFeatures.length);
                                this.addFeatures(lineFeatures);
                            }
                        } catch (error) {
                            console.error('Error loading KMZ for platebound:', error);
                        }
                    },
                }),
                opacity: 0.8,
                visible: false,
                zIndex: 30,
            }),
            seismicity: new VectorLayer({
                source: new VectorSource({
                    format: new KML({ extractStyles: false }),
                    loader: async function (this: any, _extent, _resolution, projection) {
                        try {
                            const response = await fetch('/kmz/dynamic_earth_kmz_file.v2.kmz');
                            const arrayBuffer = await response.arrayBuffer();
                            const zip = await JSZip.loadAsync(arrayBuffer);
                            let kmlContent = null;
                            for (const filename in zip.files) {
                                if (filename.endsWith('.kml')) {
                                    kmlContent = await zip.files[filename].async('text');
                                    // Strip IconStyles to prevent CORS errors while keeping PolyStyles
                                    kmlContent = kmlContent.replace(/<IconStyle>[\s\S]*?<\/IconStyle>/g, '');
                                    break;
                                }
                            }
                            if (kmlContent) {
                                const kmlFormat = new KML({ extractStyles: false });
                                const features = kmlFormat.readFeatures(kmlContent, {
                                    dataProjection: 'EPSG:4326',
                                    featureProjection: projection,
                                });
                                // Filter for Points with "Magnitude", "M ", or Year in name (Seismicity)
                                const quakeFeatures = features.filter(f => {
                                    const type = f.getGeometry()?.getType();
                                    const name = f.get('name') || '';
                                    return type === 'Point' && (name.includes('Magnitude') || /^\d{4}$/.test(name) || name.startsWith('M '));
                                });
                                console.log('Filtered Seismicity features:', quakeFeatures.length);
                                this.addFeatures(quakeFeatures);
                            }
                        } catch (error) {
                            console.error('Error loading KMZ for seismicity:', error);
                        }
                    },
                }),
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
                source: new VectorSource({
                    format: new KML({ extractStyles: false }),
                    loader: async function (this: any, _extent, _resolution, projection) {
                        try {
                            const response = await fetch('/kmz/dynamic_earth_kmz_file.v2.kmz');
                            const arrayBuffer = await response.arrayBuffer();
                            const zip = await JSZip.loadAsync(arrayBuffer);
                            let kmlContent = null;
                            for (const filename in zip.files) {
                                if (filename.endsWith('.kml')) {
                                    kmlContent = await zip.files[filename].async('text');
                                    // Strip IconStyles to prevent CORS errors while keeping PolyStyles
                                    kmlContent = kmlContent.replace(/<IconStyle>[\s\S]*?<\/IconStyle>/g, '');
                                    break;
                                }
                            }
                            if (kmlContent) {
                                const kmlFormat = new KML({ extractStyles: false });
                                const features = kmlFormat.readFeatures(kmlContent, {
                                    dataProjection: 'EPSG:4326',
                                    featureProjection: projection,
                                });
                                // Filter for Points that are NOT earthquakes (Volcanoes)
                                const volcanoFeatures = features.filter(f => {
                                    const type = f.getGeometry()?.getType();
                                    const name = f.get('name') || '';
                                    const isQuake = name.includes('Magnitude') || /^\d{4}$/.test(name) || name.startsWith('M ');
                                    // Also exclude the oddly named "OTF" points/lines if they appear as points
                                    // And exclude Seafloor Age labels (ending in "Ma") to prevent clutter
                                    return type === 'Point' && !isQuake && !name.startsWith('OTF') && !name.startsWith('OSR') && !/\d+\s?Ma$/.test(name);
                                });
                                console.log('Filtered Volcanoes features:', volcanoFeatures.length);
                                this.addFeatures(volcanoFeatures);
                            }
                        } catch (error) {
                            console.error('Error loading KMZ for volcanoes:', error);
                        }
                    },
                }),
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

    // Load AgeOfEarthLithosphere KMZ
    useEffect(() => {
        const loadAgeOfEarthKmz = async () => {
            try {
                const response = await fetch('/kmz/AgeOfEarthLithosphere.kmz');
                const arrayBuffer = await response.arrayBuffer();
                const zip = await JSZip.loadAsync(arrayBuffer);

                let kmlContent = null;
                for (const filename in zip.files) {
                    if (filename.endsWith('.kml')) {
                        kmlContent = await zip.files[filename].async('text');
                        break;
                    }
                }

                if (!kmlContent) return;

                const parser = new DOMParser();
                const doc = parser.parseFromString(kmlContent, 'text/xml');
                const groundOverlays = doc.getElementsByTagName('GroundOverlay');
                const newLayers: Record<string, ImageLayer<Static>> = {};

                for (let i = 0; i < groundOverlays.length; i++) {
                    const overlay = groundOverlays[i];
                    const nameNode = overlay.getElementsByTagName('name')[0];
                    const name = nameNode ? nameNode.textContent?.toLowerCase() || '' : '';

                    const iconNode = overlay.getElementsByTagName('Icon')[0];
                    const hrefNode = iconNode ? iconNode.getElementsByTagName('href')[0] : null;
                    const href = hrefNode ? hrefNode.textContent : null;

                    const latLatBox = overlay.getElementsByTagName('LatLonBox')[0];
                    const north = parseFloat(latLatBox?.getElementsByTagName('north')[0]?.textContent || '0');
                    const south = parseFloat(latLatBox?.getElementsByTagName('south')[0]?.textContent || '0');
                    const east = parseFloat(latLatBox?.getElementsByTagName('east')[0]?.textContent || '0');
                    const west = parseFloat(latLatBox?.getElementsByTagName('west')[0]?.textContent || '0');

                    if (href) {
                        let imageBlobUrl = '';
                        // Handle relative paths (most likely just the filename in root of zip)
                        const imagePath = href;
                        if (zip.files[imagePath]) {
                            const blob = await zip.files[imagePath].async('blob');
                            imageBlobUrl = URL.createObjectURL(blob);
                        } else {
                            console.warn('Image not found in zip:', imagePath);
                            continue;
                        }

                        let layerId = `lithosphere_unknown_${i}`;
                        if (name.includes('isocontour')) {
                            layerId = 'lithosphere_ocean_contours';
                        } else if (name.includes('isochron')) {
                            layerId = 'lithosphere_ocean_rainbow';
                        } else if (name.includes('age continent')) {
                            layerId = 'lithosphere_continental';
                        }

                        const layer = new ImageLayer({
                            source: new Static({
                                url: imageBlobUrl,
                                imageExtent: [west, south, east, north],
                                projection: 'EPSG:4326'
                            }),
                            opacity: 0.7,
                            visible: false,
                            zIndex: 25 // Adjust as needed
                        });

                        newLayers[layerId] = layer;

                        // Add to map immediately if map exists
                        if (mapRef.current) {
                            mapRef.current.addLayer(layer);
                        }
                    }
                }

                setOverlayLayers(prev => ({ ...prev, ...newLayers }));

            } catch (error) {
                console.error('Error loading AgeOfEarthLithosphere KMZ:', error);
            }
        };

        loadAgeOfEarthKmz();
    }, []); // Run once on mount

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
            className="absolute inset-0 w-full h-full"
            style={{ background: 'hsl(222 47% 6%)' }}
        />
    );
};

export default MapView;
