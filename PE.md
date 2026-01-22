# Permanente evaluatie

**Vul hieronder verder aan zoals beschreven in de [projectopgave](https://javascript.pit-graduaten.be/evaluatie/mobile/pe.html).**

## Scherm 1

![](./assets-pe/characterPage.png)

Dit scherm toont het detail overzicht van een D&D character.
Bovenaan wordt de basis info (naam, class subclass, level) getoond.
Er staat een button die naar de levelUp pagina navigeert en een button die naar de Kalender pagina navigeert.

De content van de pagina is verdeeld in 3 tabs.

De eerste toont de algemene info van het character(Stats, Proficiencies, beschrijving, ...)

De tweede toont een lijst van alle verworven features, gebaseerd op de class, subclass en characterlevel

De derde toont een lijst van alle verworven spells, gebaseerd op de class, subclass en characterlevel

De info komt van de database die ik voor het Project van Backend ga maken, inclusief authenticatie.

## Scherm 2

![](./assets-pe/levelupPage.png)

Dit is de LevelUp pagina.

Hier wordt uit de database opgehaald en getoond; alle features en spells die de huidige character bij het volgende level zal krijgen.

Dit bevat mogelijk een keuze van features die de gebruiker hier kan selecteren.

Hier wordt ook de keuze voor class en subclass getoond op de bijhorende levels.

Bovenaan staat een bevestigingsknop die de levelup simuleert door in de database het level van de character te veranderen en de gemaakte keuzes te registreren. Hierdoor worden de nieuwe features bij de detailpagina getoond.

Er is ook een back knop om de LevelUp die terug naar de detail pagina navigeert zonder veranderingen door te geven.

## Scherm 3

Hier wordt een overzicht getoond van alle gemaakte characters met de basis info. Als de gebruiker op een character klikt, wordt er genavigeerd naar de detail pagina van dat character.

Met een Longpress op een character kan de gebruiker 
(1?)de character verwijderen na een confirmatie popup.
(2?)meerdere character selecter om te verwijderen.

Dit scherm toont ook een button die naar de Kalender pagina navigeert en een button om uit te loggen.

## Scherm 4

Dit scherm toont
(1?)een lijst van geplande D&D sessions.
(2?)een kalenderweergave met geplande D&D sessions op de juiste datum.

Hier kan de gebruiker D&D sessions beheren. De sessions worden gesynct met de device kalender.

Bij elke session kan een D&D character worden toegevoegd.

1 dag voor elke session stuurt de app een notification die de gebruiker aan de session herinnert.

Deze notifications hebben een gepersonaliseerde tekst gebaseerd op de class van de bijhorenede character.

## Scherm 5

Als de app opent wordt een loginscherm getoond.

Hier kan de gebruiker inloggen or een account aanmaken.

Na inloggen of aanmaken wordt er naar het character overzicht genavigeerd.

Als de gebruiker all is ingelogd bij het opstarten van de app, wordt er automatisch naar het character overzicht genavigeerd.

## Native modules

Expo Calendar: voor het syncen van de geplande D&D sessions

Expo Notifications: voor het sturen van gepersonaliseerde notifications.


## Online services

Voor deze app gebruik ik de database die ik voor het Project van Backend ga maken, inclusief authenticatie.

Deze bevat informate over de classes, features, spells en characters


## Gestures & animaties

Een longpress voor het verwijderen of multiselecter van characters

of Dubbletab voor verwijderen en Longpress voor multiselect

animatie
?? Misschien kunnen de features en spells in de LevelUp page één voor één met een SlideIn of FadeIn animation getoond worden.


# Feedback

Alle minimum vereisten zitten goed. 

Als je een gesture voor verwijderen wil gebruiken, kan je best een swipe gebruiken. Bij een longpress toon je meestal een menu met verschillende acties. 
Voor animatie kan je altijd eens naar voorbeelden zoeken online, deze kan je dan koppelen aan een gesture bv. het verwijderen.

