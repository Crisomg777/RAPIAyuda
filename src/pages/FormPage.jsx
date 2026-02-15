
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MultiStepForm from '@/components/MultiStepForm';
import { Toaster } from '@/components/ui/toaster';

const FormPage = () => {
  return (
    <>
      <Helmet>
        <title>Solicitud de Préstamo - RAPIAyuda</title>
        <meta 
          name="description" 
          content="Completa tu solicitud de préstamo en 4 simples pasos con RAPIAyuda. Proceso rápido, seguro y 100% digital." 
        />
      </Helmet>
      
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Solicita tu préstamo
              </h1>
              <p className="text-lg text-gray-600">
                Completa el formulario y recibe una respuesta en minutos
              </p>
            </div>
            <MultiStepForm />
          </div>
        </main>
        <Footer />
        <Toaster />
      </div>
    </>
  );
};

export default FormPage;
