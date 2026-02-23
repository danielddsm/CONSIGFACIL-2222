/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FaEnvelopeOpenText, FaPaperPlane, FaCopy, FaCheck, FaDownload, FaUpload, FaIdCard, FaAddressCard, FaTriangleExclamation, FaCode, FaFilePdf } from 'react-icons/fa6';

export default function App() {
  const emailToCopy = "camardela@educacao.am.gov.br";
  const [copyButtonText, setCopyButtonText] = useState("Copiar E-mail");
  const [showTooltip, setShowTooltip] = useState(false);
  const copyEmail = () => {
    navigator.clipboard.writeText(emailToCopy).then(() => {
      setCopyButtonText("Copiado!");
      setShowTooltip(true);
      setTimeout(() => {
        setCopyButtonText("Copiar E-mail");
        setShowTooltip(false);
      }, 2000);
    }).catch(err => {
      console.error('Erro ao copiar: ', err);
      alert("Não foi possível copiar automaticamente. Por favor, copie manualmente.");
    });
  };

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen relative overflow-x-hidden font-sans selection:bg-cyan-500 selection:text-white">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">

        {/* Header Section */}
        <motion.header
          initial={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <div className="inline-block p-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
            <FaEnvelopeOpenText className="text-3xl text-cyan-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
            Atualização do E-mail Institucional
          </h1>
          <p className="text-white text-lg max-w-2xl mx-auto">
            Siga o passo a passo abaixo para atualizar seus dados no Portal ConsigFacil.
          </p>
        </motion.header>



        {/* Step 1: The Email (Priority) */}
        <motion.div
          initial={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="glass-card rounded-2xl p-8 mb-6 border-l-4 border-cyan-500"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <FaPaperPlane className="text-cyan-400" /> Destino dos Documentos
              </h2>
              <p className="text-white text-sm mb-4">Envie todos os arquivos reunidos para o e-mail abaixo:</p>
              <div className="bg-slate-900/80 rounded-lg px-6 py-3 border border-slate-700 inline-flex items-center gap-3">
                <span id="email-text" className="text-lg font-mono text-cyan-300">{emailToCopy}</span>
              </div>
            </div>
            <button onClick={copyEmail} className="group relative px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/20 active:scale-95 flex items-center gap-2">
              <FaCopy />
              <span id="copy-btn-text">{copyButtonText}</span>

              {/* Tooltip */}
              <span
                id="copy-tooltip"
                className={`absolute -top-10 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs py-1 px-2 rounded transition-opacity duration-300 pointer-events-none ${showTooltip ? 'opacity-100' : 'opacity-0'}`}
              >
                Copiado!
              </span>
            </button>
          </div>
          <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-3">
            <FaTriangleExclamation className="text-yellow-500 mt-1" />
            <p className="text-sm text-yellow-200/80">
              <strong>Importante:</strong> O envio deve ser realizado exclusivamente pelo seu <strong>e-mail institucional</strong> para garantir a segurança dos dados.
            </p>
          </div>
        </motion.div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

          {/* Item 1: Requerimento */}
          <motion.div
            initial={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="glass-card rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <FaFilePdf className="text-6xl text-red-500" />
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
                <span className="font-bold">1</span>
              </div>
              <label className="checkbox-wrapper cursor-pointer relative w-6 h-6">
                <input type="checkbox" className="peer appearance-none w-full h-full border-2 border-slate-500 rounded bg-transparent checked:bg-green-500 checked:border-green-500 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 text-white transition-opacity">
                  <FaCheck className="text-xs" />
                </div>
              </label>
            </div>

            <h3 className="text-lg font-bold text-white mb-2">Requerimento</h3>
            <p className="text-white text-sm mb-4">Baixe o modelo oficial, preencha e assine.</p>

            <a href="https://drive.usercontent.google.com/u/0/uc?id=1SnzJsfs2O4rySurFdgP-euHSTED4czKA&export=download" target="_blank" className="block w-full">
              <button className="w-full py-2 px-4 bg-slate-700 hover:bg-red-600 hover:text-white text-slate-300 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium border border-slate-600 hover:border-red-500">
                <FaDownload /> Baixar PDF
              </button>
            </a>
          </motion.div>

          {/* Item 2: RG */}
          <motion.div
            initial={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="glass-card rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <FaIdCard className="text-6xl text-purple-500" />
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                <span className="font-bold">2</span>
              </div>
              <label className="checkbox-wrapper cursor-pointer relative w-6 h-6">
                <input type="checkbox" className="peer appearance-none w-full h-full border-2 border-slate-500 rounded bg-transparent checked:bg-green-500 checked:border-green-500 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 text-white transition-opacity">
                  <FaCheck className="text-xs" />
                </div>
              </label>
            </div>

            <h3 className="text-lg font-bold text-white mb-2">RG Digitalizado</h3>
            <p className="text-white text-sm mb-4">Digitalize frente e verso em um único arquivo PDF.</p>

            <div className="w-full py-2 px-4 bg-slate-800/50 rounded-lg border border-slate-700 border-dashed flex items-center justify-center gap-2 text-xs text-slate-500">
              <FaUpload /> Anexar ao e-mail
            </div>
          </motion.div>

          {/* Item 3: CPF */}
          <motion.div
            initial={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="glass-card rounded-2xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <FaAddressCard className="text-6xl text-orange-500" />
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                <span className="font-bold">3</span>
              </div>
              <label className="checkbox-wrapper cursor-pointer relative w-6 h-6">
                <input type="checkbox" className="peer appearance-none w-full h-full border-2 border-slate-500 rounded bg-transparent checked:bg-green-500 checked:border-green-500 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 text-white transition-opacity">
                  <FaCheck className="text-xs" />
                </div>
              </label>
            </div>

            <h3 className="text-lg font-bold text-white mb-2">CPF Digitalizado</h3>
            <p className="text-white text-sm mb-4">Digitalize frente e verso em um único arquivo PDF.</p>

            <div className="w-full py-2 px-4 bg-slate-800/50 rounded-lg border border-slate-700 border-dashed flex items-center justify-center gap-2 text-xs text-slate-500">
              <FaUpload /> Anexar ao e-mail
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="text-center text-slate-500 text-sm"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <FaCode className="text-cyan-600" />
            <span>Web Designer: Daniel Martins</span>
          </div>
          <p className="text-white">&copy; 2026 ConsigFacil - Todos os direitos reservados.</p>
        </motion.footer>

      </div>
    </div>
  );
}
