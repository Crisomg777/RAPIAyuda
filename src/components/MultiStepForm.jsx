
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, Loader2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    // PASO 1 - DATOS PERSONALES
    firstName: '',
    lastName: '',
    docType: 'Cédula',
    docNumber: '',
    issueDate: '',
    phone: '',
    address: '',
    city: '',
    
    // PASO 2 - INFORMACIÓN LABORAL
    company: '',
    email: '',
    jobType: 'Empleado',
    
    // PASO 3 - REFERENCIAS FAMILIARES
    ref1Name: '',
    ref1Relation: 'Padre',
    ref1Phone: '', // New field
    ref2Name: '',
    ref2Phone: '',
    ref2Relation: 'Madre',
    
    // PASO 4 - CANTIDAD
    amount: ''
  });

  const [errors, setErrors] = useState({});
  const totalSteps = 4;

  const validateField = (name, value) => {
    let error = '';
    
    // Common validation patterns
    const phoneRegex = /^\d{7,15}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    switch (name) {
      // Step 1
      case 'firstName':
        if (!value.trim()) error = 'El nombre es obligatorio';
        break;
      case 'lastName':
        if (!value.trim()) error = 'El apellido es obligatorio';
        break;
      case 'docNumber':
        if (!value.trim()) error = 'El número de identidad es obligatorio';
        break;
      case 'issueDate': // Now required
        if (!value.trim()) error = 'La fecha de expedición es obligatoria';
        break;
      case 'phone':
        if (!value.trim()) error = 'El celular es obligatorio';
        else if (!phoneRegex.test(value.replace(/\D/g,''))) error = 'Número inválido';
        break;
      case 'city':
        if (!value.trim()) error = 'La ciudad es obligatoria';
        break;
        
      // Step 2
      case 'company':
        if (!value.trim()) error = 'La empresa es obligatoria';
        break;
      case 'email': // Now required
        if (!value.trim()) error = 'El correo es obligatorio';
        else if (!emailRegex.test(value)) error = 'Email inválido';
        break;
        
      // Step 3
      case 'ref1Name':
        if (!value.trim()) error = 'El nombre de referencia es obligatorio';
        break;
      case 'ref1Phone': // New validation
        if (!value.trim()) error = 'El celular de referencia es obligatorio';
        else if (!phoneRegex.test(value.replace(/\D/g,''))) error = 'Número inválido';
        break;
      case 'ref2Name':
        if (!value.trim()) error = 'El nombre de referencia es obligatorio';
        break;
      case 'ref2Phone':
        if (!value.trim()) error = 'El celular de referencia es obligatorio';
        else if (!phoneRegex.test(value.replace(/\D/g,''))) error = 'Número inválido';
        break;
        
      default:
        break;
    }
    
    return error;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Real-time validation
    const error = validateField(name, newValue);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};
    let isValid = true;
    
    const check = (field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    };

    switch (step) {
      case 1:
        check('firstName');
        check('lastName');
        check('docNumber');
        check('issueDate'); // Added
        check('phone');
        check('city');
        break;
      case 2:
        check('company');
        check('email'); // Added check
        break;
      case 3:
        check('ref1Name');
        check('ref1Phone'); // Added
        check('ref2Name');
        check('ref2Phone');
        break;
      case 4:
        // No required fields in step 4 anymore
        break;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(prev => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      toast({
        title: "Campos incompletos",
        description: "Por favor revisa los campos marcados en rojo.",
        variant: "destructive"
      });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Final validation check (although step 4 has no required fields, we check integrity)
    if (!validateStep(4)) {
       return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "¡Solicitud Enviada!",
        description: "Hemos recibido tu solicitud correctamente.",
        className: "bg-green-600 text-white border-none"
      });
      
      // Reset form
      setFormData({
        firstName: '', lastName: '', docType: 'Cédula', docNumber: '',
        issueDate: '', phone: '', address: '', city: '',
        company: '', email: '', jobType: 'Empleado',
        ref1Name: '', ref1Relation: 'Padre', ref1Phone: '',
        ref2Name: '', ref2Phone: '', ref2Relation: 'Madre',
        amount: ''
      });
      setCurrentStep(1);
    }, 2000);
  };

  const renderInput = (label, name, type = 'text', required = false, placeholder = '', options = null) => {
    const isError = !!errors[name];
    
    return (
      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        {options ? (
          <select
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            className={`w-full px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-[#6B9FD9] focus:border-transparent transition-all ${
              isError ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            {options.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            placeholder={placeholder}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6B9FD9] focus:border-transparent transition-all ${
              isError ? 'border-red-500' : 'border-gray-300'
            }`}
          />
        )}
        {isError && (
          <p className="text-red-500 text-xs mt-1 animate-pulse">{errors[name]}</p>
        )}
      </div>
    );
  };

  const stepVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2 relative">
          {/* Progress Line Background */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2 rounded-full" />
          
          {/* Active Progress Line */}
          <div 
            className="absolute top-1/2 left-0 h-1 bg-[#6B9FD9] -z-10 -translate-y-1/2 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          />

          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex flex-col items-center gap-2 bg-white px-2">
              <div
                className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm md:text-base transition-all duration-300 ${
                  step < currentStep
                    ? 'bg-green-500 text-white scale-110'
                    : step === currentStep
                    ? 'bg-[#6B9FD9] text-white scale-110 shadow-lg shadow-[#6B9FD9]/30'
                    : 'bg-gray-100 text-gray-400 border border-gray-200'
                }`}
              >
                {step < currentStep ? <Check className="w-5 h-5" /> : step}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs md:text-sm text-gray-500 font-medium px-1">
          <span className={currentStep >= 1 ? 'text-[#6B9FD9]' : ''}>Personal</span>
          <span className={currentStep >= 2 ? 'text-[#6B9FD9]' : ''}>Laboral</span>
          <span className={currentStep >= 3 ? 'text-[#6B9FD9]' : ''}>Referencias</span>
          <span className={currentStep >= 4 ? 'text-[#6B9FD9]' : ''}>Finalizar</span>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 border border-gray-100">
        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                variants={stepVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <div className="border-b pb-4 mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Datos Personales</h3>
                  <p className="text-sm text-gray-500">Ingresa tu información básica de identificación</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {renderInput('Nombre', 'firstName', 'text', true, 'Tu nombre')}
                  {renderInput('Apellido', 'lastName', 'text', true, 'Tu apellido')}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {renderInput('Tipo de documento', 'docType', 'select', true, '', ['Cédula', 'Pasaporte', 'Tarjeta de Identidad'])}
                  {renderInput('Número de identidad', 'docNumber', 'text', true, 'Ej: 123456789')}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {renderInput('Fecha de expedición', 'issueDate', 'date', true)}
                  {renderInput('Celular', 'phone', 'tel', true, 'Ej: 3001234567')}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {renderInput('Dirección', 'address', 'text', false, 'Dirección de residencia')}
                  {renderInput('Ciudad', 'city', 'text', true, 'Ciudad de residencia')}
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                variants={stepVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <div className="border-b pb-4 mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Información Laboral</h3>
                  <p className="text-sm text-gray-500">Cuéntanos sobre tu actividad económica actual</p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {renderInput('Empresa donde labora', 'company', 'text', true, 'Nombre de la empresa')}
                  {renderInput('Correo electrónico', 'email', 'email', true, 'ejemplo@correo.com')}
                  {renderInput('Tipo de trabajo', 'jobType', 'select', true, '', ['Empleado', 'Independiente'])}
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                variants={stepVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <div className="border-b pb-4 mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Referencias Familiares</h3>
                  <p className="text-sm text-gray-500">Necesitamos dos referencias personales o familiares</p>
                </div>

                <div className="bg-[#f0f7ff] p-4 rounded-lg space-y-4 border border-[#e0efff]">
                  <h4 className="font-semibold text-[#6B9FD9] text-sm uppercase tracking-wide">Referencia 1</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderInput('Nombre completo', 'ref1Name', 'text', true, 'Nombre del familiar')}
                    {renderInput('Celular', 'ref1Phone', 'tel', true, 'Número de contacto')}
                  </div>
                  {renderInput('Parentesco', 'ref1Relation', 'select', true, '', ['Padre', 'Madre', 'Hermano/a', 'Cónyuge', 'Otro'])}
                </div>

                <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                  <h4 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Referencia 2</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {renderInput('Nombre completo', 'ref2Name', 'text', true, 'Nombre del familiar')}
                    {renderInput('Celular', 'ref2Phone', 'tel', true, 'Número de contacto')}
                  </div>
                  {renderInput('Parentesco', 'ref2Relation', 'select', true, '', ['Padre', 'Madre', 'Hermano/a', 'Cónyuge', 'Otro'])}
                </div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                key="step4"
                variants={stepVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6"
              >
                <div className="border-b pb-4 mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Finalizar Solicitud</h3>
                  <p className="text-sm text-gray-500">Confirma los detalles finales para enviar tu solicitud</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-[#f0f7ff] p-6 rounded-lg border border-[#e0efff] text-center">
                    <p className="text-gray-600 mb-4">Estás a un paso de completar tu solicitud. Si deseas, puedes indicar un monto específico.</p>
                    <div className="max-w-xs mx-auto">
                       {renderInput('Cantidad solicitada (Opcional)', 'amount', 'number', false, 'Monto en pesos')}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8 pt-4 border-t border-gray-100">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center gap-2 px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 font-medium transition-all"
              >
                <ChevronLeft size={20} />
                Atrás
              </button>
            )}
            
            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#6B9FD9] hover:bg-[#5a8ec7] text-white rounded-lg font-medium shadow-lg shadow-[#6B9FD9]/30 transition-all transform active:scale-95"
              >
                Siguiente
                <ChevronRight size={20} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold shadow-lg shadow-green-500/30 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Enviando...
                  </>
                ) : (
                  'Enviar'
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default MultiStepForm;
