const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
]

function findMutantByPower(mutantsList, power) {
  const foundMutants = []

  for (let i = 0; i < mutantsList.length; i++) {
    if (mutantsList[i].power === power) {
      foundMutants.push(mutantsList[i].name)
    }
  }

  if (foundMutants.length > 0) {
    return `Mutante(s) con el poder "${power}": ${foundMutants.join(', ')}`
  } else {
    return `No se encontraron mutantes con el poder "${power}"`
  }
}

// Ejemplos de prueba
console.log(findMutantByPower(mutants, 'telepathy'))
console.log(findMutantByPower(mutants, 'invisibility'))
console.log(findMutantByPower(mutants, 'telekinesis'))
