// frontend/client/src/App.tsx

// On retire les imports inutiles (useState, logos, App.css)
// import { useState } from 'react'
// import './App.css'

function App() {
	return (
		// Les classes CSS Tailwind :
		// p-8 : Padding 2rem (espace intérieur)
		// text-3xl : Grande taille de texte
		// font-bold : Texte en gras
		// text-amber-700 : Couleur ocre/ambrée chaude, parfaite pour l'identité Thiep & Co.
		<div className="p-8 text-3xl font-bold text-amber-700">
			<h1>Bienvenue sur Thiep & Co. ! Le Frontend est prêt.</h1>
		</div>
	);
}

export default App;
