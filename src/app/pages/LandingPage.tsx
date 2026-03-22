import React from 'react';
import {
  Header,
  Hero,
  ProductCard,
  QualitySection,
  LogisticsFacts,
  AllergensAccordion,
  Footer
} from '../components/LandingComponents';
import goldenRaisinsQC from '../../assets/1b1d43a17f5d5eb93426dcf518f25430c40ad921.png';
import dryingProcess from '../../assets/1ea208a0cec223b5bfb05f495bf475110d8013de.png';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] selection:bg-amber-100 selection:text-amber-900 font-['DM_Sans']">
      <Header />

      <main>
        <Hero />

        {/* Products — generous whitespace, asymmetric label + grid */}
        <section id="products" className="pt-28 pb-16 md:pt-36 md:pb-20 bg-white">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
              <div className="md:col-span-4">
                <span className="font-['DM_Sans'] text-[11px] font-semibold tracking-[0.2em] uppercase text-amber-700 block mb-4">
                  Products
                </span>
                <h2 className="font-['Outfit'] text-3xl md:text-4xl font-bold leading-tight text-stone-900">
                  Dark & Golden
                  <br />
                  <span className="text-stone-400">Raisins</span>
                </h2>
              </div>
              <div className="md:col-span-8 flex items-end">
                <p className="font-['DM_Sans'] text-base text-stone-500 leading-relaxed max-w-xl">
                  Available in Small (6–8.9 mm), Medium (9–11.9 mm), and Large (+12 mm). Below are our specifications for each type.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ProductCard
                type="Dark"
                title="Dark Raisins"
                description="Consistent quality and stable specs for trade and retail channels."
                image={dryingProcess}
              />
              <ProductCard
                type="Golden"
                title="Golden Raisins"
                description="Bright color and clean sweetness for premium applications."
                image={goldenRaisinsQC}
              />
            </div>
          </div>
        </section>

        <QualitySection />

        <LogisticsFacts />

        <AllergensAccordion />
      </main>

      <Footer />
    </div>
  );
}
