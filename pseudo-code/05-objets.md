VARIABLES
personne:objet

DEBUT
personne.nom
personne.prenom
prénom +  espace + le nom 
RETOURNE result
FIN


VARIABLES 
result:{nom:Chaine, age:Entier} []
personnes:{nom:Chaine, age:Entier} []
ageMin: entiers
personne:{nom:Chaine, age:Entier} 

DEBUT
POUR CHAQUE personne DANS personnes
SI personne.age >= ageMin
ALORS AJOUTER personne A result
FIN SI
FIN POUR
RETOURNE result
FIN

VARIABLES
tableau:{nom:Chaine, age:Entier} []
resultat:{nom:Chaine, age:Entier} []
min: {nom:Chaine, age:Entier}
elem: {nom:Chaine, age:Entier}

DEBUT
TANT QUE tab.length > 0
POUR elem  DANS tab
SI elem.nom <= min.nom ALORS
min <- elem
FIN SI
FIN POUR
AJOUTER min A resultat
RETIRER min DE tab
FIN TANT QUE
RETOURNE resultat
FIN