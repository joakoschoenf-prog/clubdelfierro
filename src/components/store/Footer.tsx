const Footer = () => (
  <footer className="bg-secondary/50 border-t border-border mt-16">
    <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
      <div>
        <h3 className="font-['Oswald'] text-xl font-bold text-foreground mb-4">Nas-America llc</h3>
        <div className="h-px bg-border mb-4 w-48" />
        <p className="text-muted-foreground text-sm leading-relaxed">
          Es una organización creada por:<br />
          • Corredores profesionales del automovilismo.<br />
          • Organizadores de eventos.<br />
          • Programadores y diseñadores.<br />
          • Analistas de datos.
        </p>
      </div>
      <div className="bg-card/50 rounded-lg p-6 border border-border">
        <h3 className="font-['Oswald'] text-lg font-bold text-primary italic mb-4">
          Atención miembros Club Del Fierro.
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Para agilizar tu consulta, recuerda tener el nombre de usuario de tu cuenta CDF. 
          Nuestro horario de atención es de lunes a viernes de 9 AM a 18 PM.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed mt-3">
          En caso de no tener una cuenta premium, puedes ingresar al juego y solicitar la 
          creación de una cuenta premium.
        </p>
      </div>
    </div>
    <div className="border-t border-border py-4 text-center text-muted-foreground text-xs">
      © 2026 Club del Fierro. Todos los derechos reservados.
    </div>
  </footer>
);

export default Footer;
