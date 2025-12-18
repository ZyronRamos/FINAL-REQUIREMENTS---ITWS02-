//Important
const PlayerF = document.getElementById("C");
const EnemyRand = document.getElementById("ZZ");
const NameE = document.getElementById("Ename");
const SinV = document.getElementById("SinV");
const ESpecialA = document.getElementById("ESpecial");
const Attk1 = document.getElementById("EA1");
const Attk2 = document.getElementById("EA2");
const Attk3 = document.getElementById("EA3");

//Misc
const PlayerImg = document.getElementById("CharProfile");
const VesselImg = document.getElementById("Vessel");
const PlayerName = document.getElementById("PName");
const SinVName = document.getElementById("SinName");
const PlayerS = document.getElementById("Special");
const PlayerAttk1 = document.getElementById("PA1");
const PlayerAttk2 = document.getElementById("PA2");
const PlayerAttk3 = document.getElementById("PA3");

//HP and MP
const EnemyHP = document.getElementById("HPE");
const EnemyMP = document.getElementById("E_MP");
const PlayerHP = document.getElementById("HPP");
const PlayerMP = document.getElementById("P_MP");

//Button
const SpecialBtn = document.getElementById("A");
const AttkBtn1 = document.getElementById("A1");
const AttkBtn2 = document.getElementById("A2");
const AttkBtn3 = document.getElementById("A3");

//Damage and Mana Cost
let Sdmg = 0;
let A1dmg = 0;
let A2dmg = 0;
let A3dmg = 0;
let SMana = 0;
let A1Mana = 0;
let A2Mana = 0;
let A3Mana = 0;

function CharLoad() {
	let PlayerSelected = localStorage.getItem("Profile");
	
	if (PlayerSelected == "Sateriasis") {
	PlayerImg.src = "resources/image/Sateriasis.png";
    VesselImg.src = "resources/image/VenomSword.png";
    PlayerName.textContent = "NAME: Sateriasis Venomania";
    SinVName.textContent = "SIN VESSEL: Venom Sword";
    PlayerS.childNodes[1].textContent = "Special Move: Lust Demon (30MP, 50dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Venom Corruption (20MP, 35dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Sword Slash (10MP, 20dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Karate Brick Break (0MP, 10dmg)";
	document.getElementById("HPP").value = 100;
	document.getElementById("P_MP").value = 450;
	Sdmg = 50;
	A1dmg = 35;
	A2dmg = 20;
	A3dmg = 10;
	SMana = 30;
	A1Mana = 20;
	A2Mana = 10;
	}
	else if (PlayerSelected == "Banica") {
	PlayerImg.src = "resources/image/Banica.png";
    VesselImg.src = "resources/image/GlassOfConchita.png";
    PlayerName.textContent = "NAME: Banica Conchita";
    SinVName.textContent = "SIN VESSEL: Glass Of Conchita";
    PlayerS.childNodes[1].textContent = "Special Move: Master of the Graveyard (75MP, 70dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Devourer (60MP, 50dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Arte & Pollo Takedown (30MP, 30dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Flying Kick (0MP, 15dmg)";
	document.getElementById("HPP").value = 300;
	document.getElementById("P_MP").value = 500;
	Sdmg = 70;
	A1dmg = 50;
	A2dmg = 30;
	A3dmg = 15;
	SMana = 75;
	A1Mana = 60;
	A2Mana = 30;
	}
	else if (PlayerSelected == "Riliane") {
	PlayerImg.src = "resources/image/Riliane.png";
    VesselImg.src = "resources/image/MirrorsOfLucifenia.png";
    PlayerName.textContent = "NAME: Riliane Lucifen D'autriche";
    SinVName.textContent = "SIN VESSEL: Mirrors of Lucifenia";
    PlayerS.childNodes[1].textContent = "Special Move: Purge Queen (175MP, 200dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Executioner (50MP, 50dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Allen Assassination (25MP, 30dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Slap (0MP, 5dmg)";
	document.getElementById("HPP").value = 150;
	document.getElementById("P_MP").value = 200;
	Sdmg = 200;
	A1dmg = 50;
	A2dmg = 30;
	A3dmg = 5;
	SMana = 175;
	A1Mana = 50;
	A2Mana = 25;
	}
	else if (PlayerSelected == "Allen") {
	PlayerImg.src = "resources/image/Allen.png";
    VesselImg.src = "resources/image/MirrorsOfLucifenia.png";
    PlayerName.textContent = "NAME: Allen Avadonia";
    SinVName.textContent = "SIN VESSEL: Mirrors of Lucifenia";
    PlayerS.childNodes[1].textContent = "Special Move: Servant of Evil (35MP, 30dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Evil Stab (15MP, 20dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Germain Assist (10MP, 15dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: punch (0MP, 8dmg)";
	document.getElementById("HPP").value = 150;
	document.getElementById("P_MP").value = 150;
	Sdmg = 30;
	A1dmg = 20;
	A2dmg = 15;
	A3dmg = 8;
	SMana = 35;
	A1Mana = 15;
	A2Mana = 10;
	}
	else if (PlayerSelected == "Margarita") {
	PlayerImg.src = "resources/image/Margarita.png";
    VesselImg.src = "resources/image/ClockworkDoll.png";
    PlayerName.textContent = "NAME: Margarita Blankenheim";
    SinVName.textContent = "SIN VESSEL: Clockwork Doll";
    PlayerS.childNodes[1].textContent = "Special Move: Master of the Court (75MP, 80dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Gift (30MP, 40dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Sleep Mist (20MP, 25dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Scratch (0MP, 12dmg)";
	document.getElementById("HPP").value = 120;
	document.getElementById("P_MP").value = 220;
	Sdmg = 80;
	A1dmg = 40;
	A2dmg = 25;
	A3dmg = 12;
	SMana = 75;
	A1Mana = 30;
	A2Mana = 20;
	}
	else if (PlayerSelected == "Kayo") {
	PlayerImg.src = "resources/image/Kayo.png";
    VesselImg.src = "resources/image/LeviantaScissors.png";
    PlayerName.textContent = "NAME: Kayo Sudou";
    SinVName.textContent = "SIN VESSEL: Levianta Scissors";
    PlayerS.childNodes[1].textContent = "Special Move: Rahab Barisol: Envy Demon (35MP, 69dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Scissors Slashes (20MP, 40dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Fist Beatdown (5MP, 15dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Karate Brick Break (0MP, 10dmg)";
	document.getElementById("HPP").value = 600;
	document.getElementById("P_MP").value = 90;
	Sdmg = 69;
	A1dmg = 40;
	A2dmg = 15;
	A3dmg = 10;
	SMana = 35;
	A1Mana = 20;
	A2Mana = 5;
	}
	else if (PlayerSelected == "Gallerian") {
	PlayerImg.src = "resources/image/Gallerian.png";
    VesselImg.src = "resources/image/MarlonSpoon.png";
    PlayerName.textContent = "NAME: Gallerian Marlon";
    SinVName.textContent = "SIN VESSEL: Marlon Spoon";
    PlayerS.childNodes[1].textContent = "Special Move: Judgement of Corruption (60MP, 65dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Greedy Judgement (30MP, 35dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Iron Gavel (15MP, 25dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Kick (0MP, 13dmg)";
	document.getElementById("HPP").value = 200;
	document.getElementById("P_MP").value = 150;
	Sdmg = 65;
	A1dmg = 35;
	A2dmg = 25;
	A3dmg = 13;
	SMana = 60;
	A1Mana = 30;
	A2Mana = 15;
	}
	else if (PlayerSelected == "Nemesis") {
	PlayerImg.src = "resources/image/Nemesis.png";
    VesselImg.src = "resources/image/GrimTheEnd.png";
    PlayerName.textContent = "NAME: Nemesis Sudou";
    SinVName.textContent = "SIN VESSEL: Grim The End";
    PlayerS.childNodes[1].textContent = "Special Move: Ending Boy 'Punishment' (100MP, 150dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Master of the Hellish Yard (50MP, 75dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Golden Bullet (15MP, 20dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Hellish Punch (0MP, 15dmg)";
	document.getElementById("HPP").value = 650;
	document.getElementById("P_MP").value = 100;
	Sdmg = 150;
	A1dmg = 75;
	A2dmg = 20;
	A3dmg = 15;
	SMana = 100;
	A1Mana = 50;
	A2Mana = 15;
	}
	else if (PlayerSelected == "MA") {
	PlayerImg.src = "resources/image/MA.png";
    VesselImg.src = "resources/image/LeviantaScissors.png";
    PlayerName.textContent = "NAME: MA";
    SinVName.textContent = "SIN VESSEL: Levianta Scissors";
    PlayerS.childNodes[1].textContent = "Special Move: Pure Evil (300MP, 150dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Time Warp (175MP, 75dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Envious Slash (50MP, 50dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Flying Kick (1MP, 15dmg)";
	document.getElementById("HPP").value = 160;
	document.getElementById("P_MP").value = 1000;
	Sdmg = 150;
	A1dmg = 75;
	A2dmg = 50;
	A3dmg = 15;
	SMana = 300;
	A1Mana = 175;
	A2Mana = 50;
	A3Mana = 1;
	}
	else if (PlayerSelected == "Gammon") {
	PlayerImg.src = "resources/image/Gammon.png";
    VesselImg.src = "resources/image/VenomSword.png";
    PlayerName.textContent = "NAME: Gammon Octo";
    SinVName.textContent = "SIN VESSEL: Venom Sword";
    PlayerS.childNodes[1].textContent = "Special Move: The Cursed Gardener (90MP, 100dmg)";
    PlayerAttk1.childNodes[1].textContent = "Attack_1: Fickle Girl Assist (70MP, 60dmg)";
    PlayerAttk2.childNodes[1].textContent = "Attack_2: Lust Slash (45MP, 25dmg)";
    PlayerAttk3.childNodes[1].textContent = "Attack_3: Hilt Smack (0MP, 14dmg)";
	document.getElementById("HPP").value = 90;
	document.getElementById("P_MP").value = 300;
	Sdmg = 100;
	A1dmg = 60;
	A2dmg = 25;
	A3dmg = 14;
	SMana = 90;
	A1Mana = 70;
	A2Mana = 45;
	}
};

if (window.location.pathname.endsWith("Player1.html")) {
    CharLoad();
}
EnemyRand.onclick = function () {
  const PlayerProfile = document.getElementById("ECP");
  const SinVessel = document.getElementById("SV");

  RNGValue = Math.floor(Math.random() * 4) + 1;

  if (RNGValue == 1) {
    PlayerProfile.src = "resources/image/Lich.png";
    SinVessel.src = "resources/image/GlassOfConchita.png";
    NameE.textContent = "NAME: Lich Arklow";
    SinV.textContent = "SIN VESSEL: Glass of Conchita";
    ESpecialA.textContent = "Special Move: Black Hole (50dmg)";
    Attk1.textContent = "Attack_1: Wing Strike (15dmg)";
    Attk2.textContent = "Attack_2: Claw (7dmg)";
    Attk3.textContent = "Attack_3: Karate Brick Break (5dmg)";
	document.getElementById("HPE").value = 500;
	document.getElementById("E_MP").value = 200;
  } 
  else if (RNGValue == 2) {
    PlayerProfile.src = "resources/image/Null2.png";
	 SinVessel.src = "resources/image/null.png";
    NameE.textContent = "NAME: File.Name.2";
    SinV.textContent = "SIN VESSEL: null";
    ESpecialA.textContent = "Special Move: Eternal Corruption (70dmg)";
    Attk1.textContent = "Attack_1: Crash (50dmg)";
    Attk2.textContent = "Attack_2: Bug (25dmg)";
    Attk3.textContent = "Attack_3: Charge (10dmg)";
	document.getElementById("HPE").value = 1000;
	document.getElementById("E_MP").value = 1/0;
  } 
  else if (RNGValue == 3) {
    PlayerProfile.src = "resources/image/Ney.png";
	 SinVessel.src = "resources/image/GlassOfConchita.png";
    NameE.textContent = "NAME: Ney Phutapie";
    SinV.textContent = "SIN VESSEL: Glass of Conchita";
    ESpecialA.textContent = "Special Move: Blood Chalice (40dmg)";
    Attk1.textContent = "Attack_1: Knife Slash (20dmg)";
    Attk2.textContent = "Attack_2: Stab (15dmg)";
    Attk3.textContent = "Attack_3: Flying Kick (7dmg)";
	document.getElementById("HPE").value = 200;
	document.getElementById("E_MP").value = 300;
  } 
  else if (RNGValue == 4) {
    PlayerProfile.src = "resources/image/Prim.png";
	 SinVessel.src = "resources/image/VenomSword.png";
    NameE.textContent = "NAME: Queen Prim Marlon";
    SinV.textContent = "SIN VESSEL: Venom Sword";
    ESpecialA.textContent = "Special Move: Extreme Bullshit (35dmg)";
    Attk1.textContent = "Attack_1: Empowered Punch (25dmg)";
    Attk2.textContent = "Attack_2: Fan Blade (15dmg)";
    Attk3.textContent = "Attack_3: Karate Brick Break (5dmg)";
	document.getElementById("HPE").value = 100;
	document.getElementById("E_MP").value = 250;
  }
	Fight();
  EnemyRand.remove();
};

function VS_L() {
	let EnHP = EnemyHP.value;
	let PlHP = PlayerHP.value;
	let EnMP = EnemyMP.value;
	let PlMP = PlayerMP.value;
	
	const LichSDamage = 50;
	const LichA1Damage = 15;
	const LichA2Damage = 7;
	const LichA3Damage = 5;
	
	//Enemy RNG Attk
	function EAttk() {
		let AttkRNGLich = Math.floor(Math.random() * 4) + 1;
		
		if (AttkRNGLich == 1) {
			if (EnMP >= 75) {
				PlHP -= LichSDamage;
				EnMP -= 75;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Lich Arklow: Black Hole!!!");
			}
			else {EAttk();}
		}
		else if (AttkRNGLich == 2) {
			if (EnMP >= 35) {
				PlHP -= LichA1Damage;
				EnMP -= 35;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Lich Arklow: Wing Strike!!!");
			}
			else {EAttk();}
		}
		else if (AttkRNGLich == 3) {
			if (EnMP >= 20) {
				PlHP -= LichA2Damage;
				EnMP -= 20;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Lich Arklow: Claw!!");
			}
			else {EAttk();}
		}
		else if (AttkRNGLich == 4) {
				PlHP -= LichA3Damage;
				document.getElementById("HPP").value = PlHP;
				alert("Lich Arklow: Karate Brick Break!");
		}
		if (PlHP < 0) {document.getElementById("HPP").value = 0;}
		if (EnHP < 0) {document.getElementById("HPE").value = 0;}
	};
	//Player Special Attack
	function PSpecialAttk() {
			PlMP -= SMana;
			EnHP -= Sdmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 1
	function PAttk1() {
			PlMP -= A1Mana;
			EnHP -= A1dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 2
	function PAttk2() {
			PlMP -= A2Mana;
			EnHP -= A2dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 3
	function PAttk3() {
			EnHP -= A3dmg;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 3 if MA
	function PAttk3MA() {
			PlMP -= A3Mana;
			EnHP -= A3dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	
	//special attack button
	SpecialBtn.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= SMana) {
			PSpecialAttk();
			EAttk();
		}
		else {alert("Not Enough Mana!");}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 1 Button
	AttkBtn1.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= A1Mana) {
			PAttk1();
			EAttk();
		}
		else {alert("Not Enough Mana!")}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 2 button
	AttkBtn2.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= A2Mana) {
			PAttk2();
			EAttk();
		}
		else {alert("Not Enough Mana!")}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 3 button
	AttkBtn3.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		let IsPlayerMA = localStorage.getItem("Profile");
		if (IsPlayerMA == "MA") {
			if (PlMP >= A1Mana) {
				PAttk3MA();
				}
			else {alert("Not Enough Mana!, Kicked Missed!")}
			EAttk();
		}
		else {
			PAttk3();
			EAttk();
		}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
};

function VS_F() {
	let EnHP = EnemyHP.value;
	let PlHP = PlayerHP.value;
	let EnMP = EnemyMP.value;
	let PlMP = PlayerMP.value;
	
	const NullSDamage = 70;
	const NullA1Damage = 50;
	const NullA2Damage = 25;
	const NullA3Damage = 10;
	
	//Enemy RNG Attk
	function EAttk() {
		let AttkRNGFile = Math.floor(Math.random() * 4) + 1;
		
		if (AttkRNGFile == 1) {
			if (EnMP >= 500) {
				PlHP -= NullSDamage;
				EnMP -= 500;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("File.Name.2: *Corrupted Noice*");
			}
			else {EAttk();}
		}
		else if (AttkRNGFile == 2) {
			if (EnMP >= 350) {
				PlHP -= NullA1Damage;
				EnMP -= 350;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("File.Name.2: *Static Noice*");
			}
			else {EAttk();}
		}
		else if (AttkRNGFile == 3) {
			if (EnMP >= 200) {
				PlHP -= NullA2Damage;
				EnMP -= 200;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("File.Name.2: *Laughs*");
			}
			else {EAttk();}
		}
		else if (AttkRNGFile == 4) {
				PlHP -= NullA3Damage;
				document.getElementById("HPP").value = PlHP;
				alert("File.Name.2: *Screams*");
		}
		if (PlHP < 0) {document.getElementById("HPP").value = 0;}
		if (EnHP < 0) {document.getElementById("HPE").value = 0;}
	};
	//Player Special Attack
	function PSpecialAttk() {
			PlMP -= SMana;
			EnHP -= Sdmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 1
	function PAttk1() {
			PlMP -= A1Mana;
			EnHP -= A1dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 2
	function PAttk2() {
			PlMP -= A2Mana;
			EnHP -= A2dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 3
	function PAttk3() {
			EnHP -= A3dmg;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 3 if MA
	function PAttk3MA() {
			PlMP -= A3Mana;
			EnHP -= A3dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	
	//special attack button
	SpecialBtn.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= SMana) {
			PSpecialAttk();
			EAttk();
		}
		else {alert("Not Enough Mana!");}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 1 Button
	AttkBtn1.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= A1Mana) {
			PAttk1();
			EAttk();
		}
		else {alert("Not Enough Mana!")}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 2 button
	AttkBtn2.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= A2Mana) {
			PAttk2();
			EAttk();
		}
		else {alert("Not Enough Mana!")}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 3 button
	AttkBtn3.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		let IsPlayerMA = localStorage.getItem("Profile");
		if (IsPlayerMA == "MA") {
			if (PlMP >= A1Mana) {
				PAttk3MA();
				}
			else {alert("Not Enough Mana!, Kicked Missed!")}
			EAttk();
		}
		else {
			PAttk3();
			EAttk();
		}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
};

function VS_N() {
	let EnHP = EnemyHP.value;
	let PlHP = PlayerHP.value;
	let EnMP = EnemyMP.value;
	let PlMP = PlayerMP.value;
	
	const NeySDamage = 40;
	const NeyA1Damage = 20;
	const NeyA2Damage = 15;
	const NeyA3Damage = 7;
	
	//Enemy RNG Attk
	function EAttk() {
		let AttkRNGNey = Math.floor(Math.random() * 4) + 1;
		
		if (AttkRNGNey == 1) {
			if (EnMP >= 50) {
				PlHP -= NeySDamage;
				EnMP -= 50;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Ney Phutapie: Blood Chalice!!!");
			}
			else {EAttk();}
		}
		else if (AttkRNGNey == 2) {
			if (EnMP >= 30) {
				PlHP -= NeyA1Damage;
				EnMP -= 30;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Ney Phutapie: Knife Slash!!!");
			}
			else {EAttk();}
		}
		else if (AttkRNGNey == 3) {
			if (EnMP >= 15) {
				PlHP -= NeyA2Damage;
				EnMP -= 15;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Ney Phutapie: Stab!!");
			}
			else {EAttk();}
		}
		else if (AttkRNGNey == 4) {
				PlHP -= NeyA3Damage;
				document.getElementById("HPP").value = PlHP;
				alert("Ney Phutapie: Flying Kick!");
		}
		if (PlHP < 0) {document.getElementById("HPP").value = 0;}
		if (EnHP < 0) {document.getElementById("HPE").value = 0;}
	};
	//Player Special Attack
	function PSpecialAttk() {
			PlMP -= SMana;
			EnHP -= Sdmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 1
	function PAttk1() {
			PlMP -= A1Mana;
			EnHP -= A1dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 2
	function PAttk2() {
			PlMP -= A2Mana;
			EnHP -= A2dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 3
	function PAttk3() {
			EnHP -= A3dmg;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 3 if MA
	function PAttk3MA() {
			PlMP -= A3Mana;
			EnHP -= A3dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	
	//special attack button
	SpecialBtn.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= SMana) {
			PSpecialAttk();
			EAttk();
		}
		else {alert("Not Enough Mana!");}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 1 Button
	AttkBtn1.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= A1Mana) {
			PAttk1();
			EAttk();
		}
		else {alert("Not Enough Mana!")}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 2 button
	AttkBtn2.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= A2Mana) {
			PAttk2();
			EAttk();
		}
		else {alert("Not Enough Mana!")}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 3 button
	AttkBtn3.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		let IsPlayerMA = localStorage.getItem("Profile");
		if (IsPlayerMA == "MA") {
			if (PlMP >= A1Mana) {
				PAttk3MA();
				}
			else {alert("Not Enough Mana!, Kicked Missed!")}
			EAttk();
		}
		else {
			PAttk3();
			EAttk();
		}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
};

function VS_P() {
	let EnHP = EnemyHP.value;
	let PlHP = PlayerHP.value;
	let EnMP = EnemyMP.value;
	let PlMP = PlayerMP.value;

	const PrimSDamage = 35;
	const PrimA1Damage = 25;
	const PrimA2Damage = 15;
	const PrimA3Damage = 5;
	
	//Enemy RNG Attk
	function EAttk() {
		let AttkRNGPrim = Math.floor(Math.random() * 4) + 1;
		
		if (AttkRNGPrim == 1) {
			if (EnMP >= 40) {
				PlHP -= PrimSDamage;
				EnMP -= 40;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Prim Marlon: *Random Rambling* *Blah Blah Blah*");
			}
			else {EAttk();}
		}
		else if (AttkRNGPrim == 2) {
			if (EnMP >= 30) {
				PlHP -= PrimA1Damage;
				EnMP -= 30;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Prim Marlon: Empowered Punch!!!");
			}
			else {EAttk();}
		}
		else if (AttkRNGPrim == 3) {
			if (EnMP >= 10) {
				PlHP -= PrimA2Damage;
				EnMP -= 10;
				document.getElementById("HPP").value = PlHP;
				document.getElementById("E_MP").value = EnMP;
				alert("Prim Marlon: Fan Blade!!");
			}
			else {EAttk();}
		}
		else if (AttkRNGPrim == 4) {
				PlHP -= PrimA3Damage;
				document.getElementById("HPP").value = PlHP;
				alert("Prim Marlon: Karate Brick Break!");
		}
		if (PlHP < 0) {document.getElementById("HPP").value = 0;}
		if (EnHP < 0) {document.getElementById("HPE").value = 0;}
	};
	//Player Special Attack
	function PSpecialAttk() {
			PlMP -= SMana;
			EnHP -= Sdmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 1
	function PAttk1() {
			PlMP -= A1Mana;
			EnHP -= A1dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 2
	function PAttk2() {
			PlMP -= A2Mana;
			EnHP -= A2dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 3
	function PAttk3() {
			EnHP -= A3dmg;
			document.getElementById("HPE").value = EnHP;
	};
	//Player Attack 3 if MA
	function PAttk3MA() {
			PlMP -= A3Mana;
			EnHP -= A3dmg;
			document.getElementById("P_MP").value = PlMP;
			document.getElementById("HPE").value = EnHP;
	};
	
	//special attack button
	SpecialBtn.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= SMana) {
			PSpecialAttk();
			EAttk();
		}
		else {alert("Not Enough Mana!");}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 1 Button
	AttkBtn1.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= A1Mana) {
			PAttk1();
			EAttk();
		}
		else {alert("Not Enough Mana!")}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 2 button
	AttkBtn2.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		if (PlMP >= A2Mana) {
			PAttk2();
			EAttk();
		}
		else {alert("Not Enough Mana!")}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
	//Attack 3 button
	AttkBtn3.onclick = function() {
	if (EnHP > 0 && PlHP > 0) {
		let IsPlayerMA = localStorage.getItem("Profile");
		if (IsPlayerMA == "MA") {
			if (PlMP >= A3Mana) {
				PAttk3MA();
				}
			else {alert("Not Enough Mana!, Kicked Missed!")}
			EAttk();
		}
		else {
			PAttk3();
			EAttk();
		}
	}
	else if (EnHP > 0 && PlHP <= 0) {
		alert("You Lose!");
		window.location.href = "Loose.html";
	}
	else if (EnHP <= 0 && PlHP > 0) {
		alert("You Win!");
		window.location.href = "Win.html";
	}
	};
};

// VS Selector
function Fight() {
  
  if (RNGValue == 1) {
	VS_L();
  } 
  else if (RNGValue == 2) {
	VS_F();
  } 
  else if (RNGValue == 3) {
	VS_N();
  } 
  else if (RNGValue == 4) {
	VS_P();
  }
};