import { useState, useEffect } from "react";
import { FaLinkedin, FaGithub, FaXTwitter, FaDownload } from "react-icons/fa6";

function App() {

const [image, setImage] = useState(localStorage.getItem("profileImage"));

const handleImageUpload = (e) => {
const file = e.target.files[0];

if (file) {
const reader = new FileReader();

reader.onloadend = () => {
setImage(reader.result);
localStorage.setItem("profileImage", reader.result);
};

reader.readAsDataURL(file);
}
};

const downloadContact = () => {

const vCard = `
BEGIN:VCARD
VERSION:3.0
FN:Jokotoye Manoah
TITLE:Frontend Developer
TEL:+2347034300490
EMAIL:manoahgoodnews@gmail.com
URL:https://www.linkedin.com/in/jokotoye-manoah-672bba293
URL:https://github.com/JM-19G
URL:https://x.com/JokotoyeM8840
END:VCARD
`;

const blob = new Blob([vCard], { type: "text/vcard" });

const link = document.createElement("a");
link.href = URL.createObjectURL(blob);
link.download = "Manoah.vcf";
link.click();

};

// const copyEmail = () => {
// navigator.clipboard.writeText("manoahgoodnews@gmail.com");
// alert("Email copied to clipboard!");
// };

return (

<div className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden p-4">
  {/* Background Glow Effects */}

  <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>

  <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>

  <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>

<div className="relative w-full max-w-sm rounded-2xl shadow-2xl p-6 text-center bg-white/10 backdrop-blur-2xl border border-white/20">

{/* PROFILE IMAGE */}

<div className="flex flex-col items-center mb-4">

<label htmlFor="upload" className="cursor-pointer relative">

<div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 blur-md animate-pulse"></div>

<div className="relative w-28 h-28 rounded-full overflow-hidden bg-gray-300 flex items-center justify-center border-4 border-white">

{image ? (
<img src={image} className="w-full h-full object-cover" />
) : (
<span className="text-gray-500 text-sm">Upload</span>
)}

</div>

</label>

<input
id="upload"
type="file"
accept="image/*"
onChange={handleImageUpload}
className="hidden"
/>

</div>

{/* NAME */}

<h1 className="text-xl font-bold text-white">
Jokotoye Manoah
</h1>

<p className="text-gray-300 text-sm mb-4">
Frontend Developer
</p>

{/* ABOUT */}

<p className="text-gray-300 text-sm mb-4 leading-relaxed">
Passionate frontend developer focused on building responsive,
user-friendly web interfaces and continuously improving
my skills through hands-on projects.
</p>

{/* SKILLS */}

<div className="flex flex-wrap justify-center gap-2 mb-6">

<span className="bg-white/60 px-3 py-1 rounded-full text-sm">
HTML
</span>

<span className="bg-white/60 px-3 py-1 rounded-full text-sm">
CSS
</span>

<span className="bg-white/60 px-3 py-1 rounded-full text-sm">
JavaScript
</span>

<span className="bg-white/60 px-3 py-1 rounded-full text-sm">
React
</span>

</div>

{/* SOCIAL ICONS */}

<div className="flex justify-center gap-6 text-2xl mb-6">

<a
href="https://www.linkedin.com/in/jokotoye-manoah-672bba293"
target="_blank"
className="text-blue-600 text-3xl hover:scale-125 transition duration-300"
>
<FaLinkedin />
</a>

<a
href="https://x.com/JokotoyeM8840"
target="_blank"
className="text-white text-3xl hover:scale-125 transition duration-300"
>
<FaXTwitter />
</a>

<a
href="https://github.com/JM-19G"
target="_blank"
className="text-white text-3xl hover:scale-125 transition duration-300"
>
<FaGithub />
</a>

</div>

{/* DOWNLOAD CONTACT */}

<button
onClick={downloadContact}
className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg w-full hover:bg-indigo-700 transition"
>
<FaDownload />
Download Contact
</button>

{/* COPY EMAIL */}

<a
href="mailto:manoahgoodnews@gmail.com?subject=Let's%20Work%20Together&body=Hello%20Manoah,%20I%20saw%20your%20digital%20business%20card."
className="flex items-center justify-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg w-full mt-3 hover:bg-black transition"
>

📧 Email Me

</a>


<p className="text-xs text-gray-300 mt-6">
© 2026 Jokotoye Manoah • Built with React & Tailwind
</p>

</div>

</div>

);
}

export default App;









