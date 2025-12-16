const stages = [
  {name: "Reconnaissance", desc: "Attackers gather information about the target."},
  {name: "Weaponization", desc: "Malware or exploit is crafted for delivery."},
  {name: "Delivery", desc: "Payload is sent to the victim via email, web, etc."},
  {name: "Exploitation", desc: "Attack exploits vulnerability to execute code."},
  {name: "Installation", desc: "Malware installs on target system."},
  {name: "Command & Control", desc: "Attacker gains remote control."},
  {name: "Actions on Objectives", desc: "Attacker achieves final goal (exfiltration, destruction)."}
];

const container = document.getElementById('kill-chain-container');

stages.forEach(stage => {
  const div = document.createElement('div');
  div.className = 'stage';
  div.innerHTML = `<h3>${stage.name}</h3><p>${stage.desc}</p>`;
  container.appendChild(div);
});
