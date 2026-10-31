import { useState } from 'react';
import emailjs from 'emailjs-com';

const PROMPT = 'nithin@portfolio:~$';

const Contact = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('idle');

  const nextStep = () => {
    if (step === 1 && email.trim()) {
      setStep(2);
    } else if (step === 2 && name.trim()) {
      setStep(3);
    }
  };

  const handleStepKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      nextStep();
    }
  };

  const handleChange = (setter) => (event) => {
    if (status === 'sent' || status === 'error') {
      setStatus('idle');
    }
    setter(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (status === 'sending' || !email.trim() || !name.trim() || !description.trim()) {
      return;
    }

    const templateParams = {
      email,
      name,
      description,
    };

    setStatus('sending');

    emailjs.send('service_4u0p81m', 'template_z3nwywd', templateParams, 'KNn_BbblQkasCsF9v')
      .then(() => {
        setStatus('sent');
        setEmail('');
        setName('');
        setDescription('');
        setStep(1);
      })
      .catch((error) => {
        console.error('Failed to send email:', error);
        setStatus('error');
      });
  };

  const handleMessageKeyDown = (event) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      handleSubmit(event);
    }
  };

  return (
    <div className="px-4 md:px-6">
      <div className="flex items-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-white mr-4 md:mr-8">Contact</h2>
        <div className="flex-grow border-t-2 border-white"></div>
      </div>

      <div className="border-2 border-white">
        <div className="flex items-stretch justify-between border-b-2 border-white select-none">
          <div className="px-3 md:px-4 py-2 text-xs md:text-sm">Terminal</div>
          <div className="hidden sm:flex items-center text-[10px] md:text-xs text-gray-500">nithin@portfolio: ~</div>
          <div aria-hidden="true" className="flex items-stretch text-xs md:text-sm">
            <span className="flex w-9 items-center justify-center border-l border-white md:w-10">_</span>
            <span className="flex w-9 items-center justify-center border-l border-white md:w-10">□</span>
            <span className="flex w-9 items-center justify-center border-l border-white md:w-10">×</span>
          </div>
        </div>

        <div className="max-h-[60vh] min-h-[320px] overflow-y-auto bg-black p-4 text-xs leading-relaxed md:p-6 md:text-sm">
          <p>Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-45-generic x86_64)</p>
          <p className="mt-2"> * Documentation:  https://help.ubuntu.com</p>
          <p> * Support:        https://ubuntu.com/pro</p>
          <p className="mt-2 text-gray-500">Last login: Sun Nov  1 10:24:17 2026 from 192.168.1.12</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-2">
            {step > 1 && (
              <p className="break-words">
                <span className="text-gray-400">{PROMPT}</span> email{' '}
                <span className="text-white">{email}</span>
              </p>
            )}

            {step > 2 && (
              <p className="break-words">
                <span className="text-gray-400">{PROMPT}</span> name{' '}
                <span className="text-white">{name}</span>
              </p>
            )}

            {step === 1 && (
              <label className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-gray-400">{PROMPT}</span>
                <span className="shrink-0">email</span>
                <input
                  type="email"
                  value={email}
                  onChange={handleChange(setEmail)}
                  onKeyDown={handleStepKeyDown}
                  placeholder="you@mail.com"
                  required
                  className="min-w-0 flex-1 basis-0 bg-transparent text-white outline-none placeholder:text-gray-600 md:min-w-[10rem]"
                />
              </label>
            )}

            {step === 2 && (
              <label className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-gray-400">{PROMPT}</span>
                <span className="shrink-0">name</span>
                <input
                  type="text"
                  value={name}
                  onChange={handleChange(setName)}
                  onKeyDown={handleStepKeyDown}
                  placeholder="Your name"
                  autoFocus
                  required
                  className="min-w-0 flex-1 basis-0 bg-transparent text-white outline-none placeholder:text-gray-600 md:min-w-[10rem]"
                />
              </label>
            )}

            {step === 3 && (
              <div className="space-y-2">
                <p>
                  <span className="text-gray-400">{PROMPT}</span> message
                </p>
                <textarea
                  value={description}
                  onChange={handleChange(setDescription)}
                  onKeyDown={handleMessageKeyDown}
                  placeholder="Type your message..."
                  rows={4}
                  autoFocus
                  required
                  className="w-full resize-none bg-transparent text-white outline-none placeholder:text-gray-600"
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-gray-400">{PROMPT}</span>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="px-1 text-white underline decoration-dotted underline-offset-4 hover:bg-white hover:text-black disabled:text-gray-600 disabled:hover:bg-transparent disabled:hover:text-gray-600"
                  >
                    {status === 'sending' ? 'sending...' : 'send'}
                  </button>
                  <span className="text-gray-600">[Ctrl+Enter]</span>
                </div>
              </div>
            )}
          </form>

          {status === 'sent' && (
            <p className="mt-4" role="status">
              <span className="text-gray-400">{PROMPT}</span> [OK] Message sent successfully.
            </p>
          )}

          {status === 'error' && (
            <p className="mt-4" role="alert">
              <span className="text-gray-400">{PROMPT}</span> [ERROR] Could not send the message. Please try again.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
