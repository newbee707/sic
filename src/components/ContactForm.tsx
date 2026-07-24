import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // On utilise un objet simple pour l'envoi
    const data = {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      _subject: `Nouveau message de ByMax: ${formData.subject}`,
    };

    try {
      const response = await fetch('https://formspree.io/f/mwvnyzbd', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        const result = await response.json();
        throw new Error(result.error || 'Erreur serveur');
      }
    } catch (error) {
      console.error("Erreur formulaire:", error);
      alert("L'envoi a échoué. Conseil : Vérifiez vos spams sur Gmail. Si vous ne trouvez rien, je vous suggère de créer un compte gratuit sur Formspree.io pour obtenir un 'Form ID' plus fiable.");
      setStatus('idle');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-1.5 h-1.5 bg-gradient-cyber rounded-full animate-pulse" />
          <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-gradient-cyber font-bold">Contact</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase">
          Envoyer un <span className="text-outline text-transparent">Message</span>
        </h2>
      </div>

      <div className="glass p-8 md:p-12 rounded-[32px] cyber-border">
        {status === 'success' ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <CheckCircle size={64} className="text-[#00f0ff] mb-6" />
            <h3 className="text-2xl font-display font-bold uppercase mb-2">Message Envoyé</h3>
            <p className="text-muted font-mono text-xs uppercase tracking-widest">Merci, je vous répondrai dès que possible.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-muted ml-2">Nom</label>
                <input 
                  required
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#00f0ff] transition-colors font-sans"
                  placeholder="Votre nom"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-muted ml-2">Email</label>
                <input 
                  required
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#00f0ff] transition-colors font-sans"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-widest text-muted ml-2">Sujet de la demande</label>
              <input 
                required
                name="subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#00f0ff] transition-colors font-sans"
                placeholder="Ex: Collaboration, Concert, Question..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-widest text-muted ml-2">Message (quelques mots)</label>
              <textarea 
                required
                name="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#00f0ff] transition-colors font-sans resize-none"
                placeholder="Votre message ici..."
              />
            </div>

            <button 
              disabled={status === 'sending'}
              type="submit"
              className="w-full group relative px-10 py-5 bg-gradient-cyber text-black font-mono text-[10px] uppercase tracking-[0.3em] font-bold overflow-hidden rounded-2xl glow-cyan flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {status === 'sending' ? (
                <span className="animate-pulse">Envoi en cours...</span>
              ) : (
                <>
                  <span>Envoyer le message</span>
                  <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}