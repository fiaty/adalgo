import { fullName, filtrerParAge, trierParNom, grouperParVille, statistiques, prixTotal, plusCher } from "./05-objets.js"

// Les fonctions retournent des objets et des tableaux d'objets.
// Utilise .toBe() pour une string, .toEqual() pour un objet ou un tableau.
// Plus d'indications sur les cas — choisis toi-même ce qui est pertinent à tester.

describe("fullName", () => {
  it("recevoir le nom et prenom et retourner le nom complet", () => {
  expect(fullName({ prenom: "Ada", nom: "Lovelace" })).toEqual("Ada Lovelace")
})
})

describe("filtrerParAge", () => {
  it("filtrer age, retire ceux qui n'ont pas le bon age", ()=>{
    expect(filtrerParAge([{ nom: "Ada", age: 28 }, { nom: "Alan", age: 17 }], 18)).toEqual([{ nom: "Ada", age: 28 }])
  })
})

describe("trierParNom", () => {
  it("trier par nom le tableau par ordre alphabétique",()=>{
    expect(trierParNom([{ nom: "Turing" }, { nom: "Lovelace" }, { nom: "Hopper" }])).toEqual([{ nom: "Hopper" }, { nom: "Lovelace" }, { nom: "Turing" }])
  })
})

// [FACULTATIF]
describe("grouperParVille", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("statistiques", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("prixTotal", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("plusCher", () => {
  it.todo("à compléter")
})
