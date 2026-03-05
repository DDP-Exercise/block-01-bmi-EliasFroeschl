"use strict";
/*******************************************************
 *     bmi.js
 *
 *     Write a small program that calculates the Body Mass Index according to parameters,
 *     given by the user. It should generate a textbased representation like the following:
 *
 *     -----------------------------------------------------
 *     Name:		         :LAST NAME:, :First name:
 *     -----------------------------------------------------
 *     Age:                  :age: Years
 *     Height:		         :size:m (i.e. 1,81m)
 *     Weight:	             :weight: kg
 *     Basal Metabolic Rate: <bmr> kcal
 *     Body Mass Index:	     <bmi>
 *     Normal Weight:        <Yes/No>
 *     Danger:		         <Yes/No>
 *     -----------------------------------------------------
 *
 *     To do so, collect data from your users. Values within :colons: are (formatted) user-inputs;
 *     values within <angle brackets> have to be calculated by your software.
 *
 *     Elias Fröschl - 2026-03-05
 *******************************************************/

/*
 * TODO: Declare and assign all necessary constants and variables with user input.
 * Make sure, to help your users understand what they need to type in, by using clear prompt-instructions.
 */

const LINE = "-----------------------------------------------------";
let bmr, bmi, normal, danger;

/**
 * Formulas:
 *
 * BMR = A + B × weight [kg] + C × height [cm] − D × age [years]
 *      For women: A=655, B=10, C=2, D=6
 *      For men: A=66, B=14, C=5, D=7
 *
 * BMI = (10000 * weight [kg]) / height² [cm]
 *
 * Normal Weight = Any BMI between 18 and 25 (including 18 and 25).
 * Danger = Any BMI lower than 16 or 30+.
 **/

/*
 * TODO: To calculate the bmr; ask your users which calculation method they would prefer (male or female).
 * Be careful. Users make typos. Make sure that you have a valid answer before moving on.
 */

// TODO: To calculate the bmi, use the given formula with all the input you have collected.
// TODO: Once you have the bmi, determine whether or not the weight is normal and if the condition is dangerous.

/*
 * TODO: Create the correct output from all your data. Make sure to stick to the promised format! NO EXCEPTIONS!
 * You can use \t to add a Tab-Space. Once your program is completed, the output in the browser console should
 * look EXACTLY like the Example-Output above (with different data, of course).
 *
 *  Valid Example:
 *   -----------------------------------------------------
 *   Name:		           NEUWERSCH, Matthias
 *   -----------------------------------------------------
 *   Age:                  35 Years
 *   Height:               1,78m
 *   Weight:               77 kg
 *   Basal Metabolic Rate: 1789 kcal
 *   Body Mass Index:      24.302487059714682
 *   Normal Weight:        Yes
 *   Danger:               No
 *   -----------------------------------------------------
 */

console.log(LINE); // Logs the dashed-line.


/*
 * TODO: Make sure to TEST YOUR SOFTWARE! Does it work, when People are smaller than 1 meter? Or taller than 2?
 * Tip: An 18-Year old Woman, sized 160cm with 60 kg should have a BMR of 1467 kcal and a BMI of 23.4375.
 */


//Variablen und User Inputs die wir benötigen
const lastName = prompt("Enter your last name:");
const firstName = prompt("Enter your first name:");

const age = Number(prompt("Enter your age in years:"));
const heightCm = Number(prompt("Enter your height in cm (example: 178):"));
const weightKg = Number(prompt("Enter your weight in kg:"));


//Methode auswählen ob man Männlich  oder Weiblich ist
let method = prompt("Choose BMR method: type male or female");
method = method.trim().toLowerCase();

while (method !== "male" && method !== "female") {
    method = prompt("That is an invalid input. Please type male or female");
    method = method.trim().toLowerCase();
}

//BMR Berechner:
if (method === "female") {
    bmr = 655 + 10 * weightKg + 2 * heightCm - 6 * age;
} else {
    bmr = 66 + 14 * weightKg + 5 * heightCm - 7 * age;
}

bmi = (10000 * weightKg) / (heightCm ** 2); //Das ist eine Hochzahl --> hoch 2 gibt es hier aus
normal = (bmi >= 18 && bmi <= 25) ? "Yes" : "No";
danger = (bmi < 16 || bmi >= 30) ? "Yes" : "No";

//Darstellung in der Console --> mit padEnd gibt man der linken spalte eine fixe breite so bleibt alles gleich untereinander --> gegoogled da das mit \t nicht gut funktioniert hat

const heightM = (heightCm / 100).toFixed(2).replace(".", ","); //für die richtige Darstellung was auch verhindert das es falsch geschrieben wird

console.log(LINE);
console.log("Name:".padEnd(24) + lastName.toUpperCase() + ", " + firstName);
console.log(LINE);
console.log("Age:".padEnd(24) + age + " Years");
console.log("Height:".padEnd(24) + heightM + "m");
console.log("Weight:".padEnd(24) + weightKg + " kg");
console.log("Basal Metabolic Rate:".padEnd(24) + Math.round(bmr) + " kcal");
console.log("Body Mass Index:".padEnd(24) + bmi);
console.log("Normal Weight:".padEnd(24) + normal);
console.log("Danger:".padEnd(24) + danger);
console.log(LINE);