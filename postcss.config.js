// frontend/client/postcss.config.js

// Importe les plugins en utilisant la syntaxe ESM
import tailwindcss from "@tailwindcss/postcss";
import autoprefixer from "autoprefixer";

export default {
	plugins: [
		// La liste des plugins
		tailwindcss({}),
		autoprefixer,
	],
};
