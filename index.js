const adjectives = ["silent", "epic", "rapid", "cosmic", "frozen", "brave", "shadow", "golden", "crimson", "electric", "mighty", "lucky", "wild", "royal", "stormy", "fierce", "swift", "clever", "ancient", "fearless", "bright", "dark", "icy", "blazing", "gentle", "noble", "stellar", "phantom", "atomic", "vivid"
];

const nouns = ["wolf", "tiger", "lion", "eagle", "falcon", "phoenix", "dragon", "panther", "bear", "fox", "cobra", "hawk", "raven", "shark", "otter", "panda", "rhino", "buffalo", "lynx", "owl", "orca", "cheetah", "jaguar", "viper", "falcon", "comet", "meteor", "nebula", "galaxy", "nova"
];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomNumber(min = 0, max = 99999) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateNickname() {
  return `${randomItem(adjectives)}_${randomItem(nouns)}_${randomNumber()}`;
}

module.exports = {
  generateNickname,
};