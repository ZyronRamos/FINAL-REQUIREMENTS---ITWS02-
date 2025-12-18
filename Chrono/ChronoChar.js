//Character UI
const Select = document.getElementById("C");
const Start = document.getElementById("Z");
const Char_Img = document.getElementById("Char_Img");
const Char1 = document.getElementById("SV");
const Char2 = document.getElementById("BC");
const Char3 = document.getElementById("RLD");
const Char4 = document.getElementById("AA");
const Char5 = document.getElementById("MB");
const Char6 = document.getElementById("KS");
const Char7 = document.getElementById("GM");
const Char8 = document.getElementById("NS");
const Char9 = document.getElementById("M_A");
const Char10 = document.getElementById("GO");
const Log_Out = document.getElementById("L_O");

	Start.onclick = function() {
	const S_Value = Select.value;
	
	const link = document.createElement("button");
	link.textContent = "Play";
	link.setAttribute("id", "ZZ");
	const link2 = document.createElement("button");
	link2.textContent = "Back";
	link2.setAttribute("id", "ZZZ");
	
	
	
	if (S_Value == "Sateriasis") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Venomania";
		Char1.style.border = "5px solid blue";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value == "Banica") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Conchita";
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid blue";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value == "Riliane") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Lucifen D'autriche";
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid blue";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value == "Allen") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Avadonia";
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid blue";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value == "Margarita") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Blankenheim";
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid blue";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value == "Kayo") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Sudou";
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid blue";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value == "Gallerian") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Marlon";
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid blue";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value == "Nemesis") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Sudou";
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid blue";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value == "MA") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value;
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid blue";
		Char10.style.border = "5px solid white";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	else if (S_Value  == "Gammon") {
		localStorage.setItem("Profile", S_Value);
		document.getElementById("X").value = S_Value + " Octo";
		Char1.style.border = "5px solid white";
		Char2.style.border = "5px solid white";
		Char3.style.border = "5px solid white";
		Char4.style.border = "5px solid white";
		Char5.style.border = "5px solid white";
		Char6.style.border = "5px solid white";
		Char7.style.border = "5px solid white";
		Char8.style.border = "5px solid white";
		Char9.style.border = "5px solid white";
		Char10.style.border = "5px solid blue";
		link.onclick = function() {
	window.location.href = "Chrono_Game_SV.html";
	};
	document.getElementById("T").appendChild(link);
	document.getElementById("T").appendChild(link2);
	Start.remove();
	}
	link2.onclick = function() {
		location.reload();
	};
};

Log_Out.onclick = function() {
	let LogOutPass = localStorage.getItem("PasswordReg");
	let LOP = prompt("Enter Password To Log Out");
	
	if (LOP == LogOutPass) {
		alert("Log Out Successfully!");
		window.location.href = "index.html";
	}
	else {
		alert("Password Incorrect, Try Again")
	}
};

