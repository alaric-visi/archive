import { NavigationBar } from './components/NavigationBar'

function App() {
  return (
    <>
      <NavigationBar />
      {/* Main Canvas Area */}
      <main className="pt-[120px] px-edge-margin-mobile md:px-edge-margin-desktop">
        <section className="min-h-[707px] flex flex-col justify-center">
          <div className="max-w-container-max mx-auto w-full text-center">
            <h1 className="font-display text-headline-lg-mobile md:text-display leading-tight">
              NOTEBOOK PROJECT
            </h1>
            <p className="font-body-lg text-secondary mt-4">
              Navigation has been integrated via StitchAI.
            </p>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
