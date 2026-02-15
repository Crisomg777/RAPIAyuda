
import React from 'react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-blue-900 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm text-blue-200">
          © {new Date().getFullYear()} RAPIAyuda. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
