var Person = /** @class */ (function () {
    // Constructeur
    function Person(firstName, lastName, age) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    // Méthode pour afficher les informations
    Person.prototype.showInfo = function () {
        console.log("Bonjour", this.firstName, this.lastName, "tu as", this.age, "ans");
    };
    return Person;
}());
// Création d'une instance de la classe Person
var personne = new Person("Bérangère", "Brunat", 54);
// Appel de la méthode showInfo
personne.showInfo();
var Animal = /** @class */ (function () {
    // Constructeur
    function Animal(name, species, soundOfCry) {
        this.name = name; // Initialisation de l'attribut name
        this.species = species; // Initialisation de l'attribut species
        this.soundOfCry = soundOfCry; // Initialisation de l'attribut soundOfCry
    }
    // Méthode pour faire le son
    Animal.prototype.makeSound = function () {
        console.log("Le", this.name, "fait partie de l'espèce", this.species, "il a un cri appelé", this.soundOfCry);
    };
    return Animal;
}());
// Création d'une instance de la classe Animal
var animaux = new Animal("chimpanzé", "pan troglodyte", "hurlement");
// Appel de la méthode makeSound
animaux.makeSound();
var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    return Book;
}());
// Tableau pour stocker les livres
var books = [];
// Ajout de livres au tableau
books.push(new Book("Dune", "Franck Herbert"));
books.push(new Book("1984", "George Orwell"));
books.push(new Book("Le Petit Prince", "Antoine de Saint-Exupéry"));
// Affichage des informations des livres dans la console
for (var _i = 0, books_1 = books; _i < books_1.length; _i++) {
    var book = books_1[_i];
    console.log("Titre :", book.title);
    console.log("Auteur :", book.author);
}
var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.getArea = function () {
        console.log("le rectangle fait", this.width * this.height, "M2");
    };
    return Rectangle;
}());
var Rectangles = new Rectangle(6, 10);
Rectangles.getArea();
var Student = /** @class */ (function () {
    function Student(name, grade) {
        this.name = name;
        this.grade = grade;
    }
    return Student;
}());
// Tableau pour stocker les livres
var Students = [];
// Ajout de livres au tableau
Students.push(new Student("Bertrand", "bachelier"));
Students.push(new Student("Amaury", "licencier"));
Students.push(new Student("Meiko", "doctorant"));
// Affichage des informations des livres dans la console
for (var _a = 0, Students_1 = Students; _a < Students_1.length; _a++) {
    var student = Students_1[_a];
    console.log("nom:", student.name);
    console.log("son niveau d'études:", student.grade);
}
var Movie = /** @class */ (function () {
    function Movie(title, year) {
        this.title = title;
        this.year = year;
    }
    Movie.prototype.getInfo = function () {
        console.log("Le titre du film est", this.title, "il est sorti en", this.year);
    };
    return Movie;
}());
// Création d'une instance de Movie
var movie = new Movie("Dune", 2023);
movie.getInfo();
var Product = /** @class */ (function () {
    function Product(name, price) {
        this.name = name;
        this.price = price;
    }
    return Product;
}());
// Tableau pour stocker les produits
var products = [];
// Ajout de produits au tableau
products.push(new Product("champignons", 4));
products.push(new Product("céleris", 2));
products.push(new Product("riz", 1.70));
products.push(new Product("yaourts", 3.90));
// Affichage des informations des produits dans la console
for (var _b = 0, products_1 = products; _b < products_1.length; _b++) {
    var product = products_1[_b];
    console.log("Le produit :", product.name, "coûte", product.price, "euros");
}
var City = /** @class */ (function () {
    function City(name, population) {
        this.name = name;
        this.population = population;
    }
    City.prototype.describe = function () {
        console.log("la ville de", this.name, "a une population de", this.population);
    };
    return City;
}());
var city = new City("Paris", 2004987);
city.describe();
var Computer = /** @class */ (function () {
    function Computer(brand, ram) {
        this.brand = brand;
        this.ram = ram;
    }
    Computer.prototype.information = function () {
        console.log("le marque d'ordinateur", this.brand, "contient", this.ram, "GO de RAM");
    };
    return Computer;
}());
var computer = new Computer("Dell", 16);
computer.information();
var BankAccount = /** @class */ (function () {
    function BankAccount(balance) {
        this.balance = balance;
    }
    BankAccount.prototype.showBalance = function () {
        console.log("Le solde de votre compte est :", this.balance, "euros");
    };
    return BankAccount;
}());
var monCompte = new BankAccount(800);
monCompte.showBalance();
var SafeBox = /** @class */ (function () {
    // Constructeur
    function SafeBox(Code) {
        this.secretCode = Code; // Initialisation du code secret
    }
    // Méthode publique pour ouvrir la boîte
    SafeBox.prototype.open = function (code) {
        if (code === this.secretCode) {
            console.log("Boîte ouverte avec succès !");
            return true; // Code correct
        }
        else {
            console.log("Code incorrect. Accès refusé !");
            return false; // Code incorrect
        }
    };
    return SafeBox;
}());
// Utilisation de la classe SafeBox
var maSafeBox = new SafeBox("1234"); // Création d'une SafeBox avec un code secret de "1234"
maSafeBox.open("1234"); // Affiche : Boîte ouverte avec succès !
maSafeBox.open("5678"); // Affiche : Code incorrect. Accès refusé !
var Email = /** @class */ (function () {
    function Email(content) {
        this.content = content;
    }
    Email.prototype.read = function () {
        console.log("l'adresse mail est :", this.content);
    };
    return Email;
}());
var email = new Email("berangerebrunat@hotmail.fr");
email.read();
var Thermostat = /** @class */ (function () {
    function Thermostat(temperature) {
        this.Temperature = temperature;
    }
    Thermostat.prototype.showTemperature = function () {
        console.log("la température est :", this.Temperature, "°C");
    };
    return Thermostat;
}());
var thermostat = new Thermostat(19);
thermostat.showTemperature();
// class Door {
//     // Propriété privée pour représenter l'état de la porte
//     private isLocked: boolean;
//     // Constructeur pour initialiser l'état de la porte
//     constructor() {
//         this.isLocked = false; // La porte est déverrouillée par défaut
//     }
//     // Méthode pour déverrouiller la porte
//     public unlock(): void {
//         if (this.isLocked) {
//             this.isLocked = false; // Déverrouille la porte
//             console.log("La porte a été déverrouillée.");
//         } else {
//             console.log("La porte est déjà déverrouillée.");
//         }
//     }
//     // Méthode pour verrouiller la porte
//     public lock(): void {
//         if (!this.isLocked) {
//             this.isLocked = true; // Verrouille la porte
//             console.log("La porte a été verrouillée.");
//         } else {
//             console.log("La porte est déjà verrouillée.");
//         }
//     }
//     // Méthode pour afficher l'état de la porte
//     public showStatus(): void {
//         const status = this.isLocked ? "verrouillée" : "déverrouillée";
//         console.log(`La porte est ${status}.`);
//     }
// }
// // Utilisation de la classe Door
// const maPorte = new Door(); // Création d'une instance de la classe Door
// maPorte.showStatus(); // Affiche l'état de la porte (déverrouillée)
// maPorte.lock(); // Verrouille la porte
// maPorte.showStatus(); // Affiche l'état de la porte (verrouillée)
// // maPorte.unlock(); // Déverrouille la porte
// maPorte.showStatus(); // Affiche l'état de la porte (déverrouillée)
var Door = /** @class */ (function () {
    function Door(key) {
        this.isLocked = key; // Initialisation de la clé de verrouillage
    }
    Door.prototype.open = function (key) {
        if (key === this.isLocked) {
            console.log("La porte s'ouvre avec succès.");
            return true; // La porte s'ouvre
        }
        else {
            console.log("Ce n'est pas la bonne clé, la porte ne s'ouvre pas.");
            return false; // La porte ne s'ouvre pas
        }
    };
    return Door;
}());
// Utilisation de la classe Door
var myDoor = new Door("coeur"); // Utiliser une majuscule pour le nom de la classe
myDoor.open("coeur"); // Affiche : La porte s'ouvre avec succès.
myDoor.open("carreau"); // Affiche : Ce n'est pas la bonne clé, la porte ne s'ouvre pas.
var Score = /** @class */ (function () {
    // Constructeur
    function Score(point) {
        this.point = point; // Initialisation avec la valeur passée
    }
    // Méthode pour ajouter des points
    Score.prototype.addPoint = function (value) {
        if (value < 0) {
            console.log("Vous ne pouvez pas avoir un score négatif");
        }
        else {
            this.point += value; // Ajout des points
            console.log("Points ajoutés :", value, "Nouveau score :", this.point);
        }
    };
    // Méthode pour afficher le score
    Score.prototype.showScore = function () {
        console.log("Le score actuel est :", this.point);
    };
    return Score;
}());
// Utilisation de la classe Score
var myScore = new Score(0); // Création d'une instance avec un score initial de 0
myScore.addPoint(10); // Ajoute 10 points
myScore.addPoint(5); // Ajoute 5 points
myScore.addPoint(-3); // Essaie d'ajouter un nombre négatif de points
myScore.showScore(); // Affiche le score actuel
var Light = /** @class */ (function () {
    // Constructeur pour initialiser l'état de la lumière
    function Light() {
        this.isOn = false; // La lumière est éteinte par défaut
    }
    // Méthode pour allumer la lumière
    Light.prototype.turnOn = function () {
        if (!this.isOn) {
            this.isOn = true; // Change l'état à "allumé"
            console.log("La lumière est allumée.");
        }
        else {
            console.log("La lumière est déjà allumée.");
        }
    };
    // Méthode pour éteindre la lumière
    Light.prototype.turnOff = function () {
        if (this.isOn) {
            this.isOn = false; // Change l'état à "éteint"
            console.log("La lumière est éteinte.");
        }
        else {
            console.log("La lumière est déjà éteinte.");
        }
    };
    // Méthode pour afficher l'état de la lumière
    Light.prototype.showStatus = function () {
        var status = this.isOn ? "allumée" : "éteinte";
        console.log("La lumière est", status);
    };
    return Light;
}());
// Utilisation de la classe Light
var maLumiere = new Light(); // Création d'une instance de Light
maLumiere.showStatus(); // Affiche l'état actuel de la lumière
maLumiere.turnOn(); // Allume la lumière
maLumiere.turnOff(); // Éteint la lumière
maLumiere.turnOff(); // Essaie d'éteindre la lumière déjà éteinte
maLumiere.showStatus(); // Affiche l'état actuel de la lumière
var Car = /** @class */ (function () {
    // Constructeur de la classe qui initialise la vitesse
    function Car(vitesse) {
        this.vitesse = vitesse; // Initialisation de la vitesse avec la valeur passée
    }
    // Méthode pour afficher la vitesse
    Car.prototype.showspeed = function () {
        if (this.vitesse > 0) {
            console.log("La vitesse de la voiture est :", this.vitesse, "km/h");
        }
        else {
            console.log("La voiture est à l'arrêt.");
        }
    };
    return Car;
}());
// Utilisation de la classe Car
var car = new Car(90); // Crée une instance de Car avec une vitesse initiale de 90
car.showspeed(); // Affiche la vitesse
var Password = /** @class */ (function () {
    function Password(value) {
        this.value = value;
    }
    Password.prototype.check = function (password) {
        return password === this.value;
    };
    return Password;
}());
var MyPassword = new Password("MDP");
console.log(MyPassword.check("MDP"));
console.log(MyPassword.check("False"));
var Wallet = /** @class */ (function () {
    function Wallet(money) {
        this.money = money;
    }
    Wallet.prototype.addMoney = function (value) {
        if (value < 0) {
            console.log("Vous ne pouvez pas avoir de l'argent en négatif dans votre portefeuille");
        }
        else {
            this.money += value;
            console.log("votre portefeuille contient", value, "euros");
        }
    };
    Wallet.prototype.showMoney = function () {
        console.log("Votre portefeuille contient désormais", this.money, "euros");
    };
    return Wallet;
}());
var MyWallet = new Wallet(0);
MyWallet.addMoney(10);
MyWallet.addMoney(15);
MyWallet.showMoney();
var User = /** @class */ (function () {
    // Constructeur pour initialiser le nom d'utilisateur et le mot de passe
    function User(username, password) {
        this.username = username; // Initialisation de username
        this.password = password; // Initialisation de password
    }
    // Méthode pour vérifier le mot de passe
    User.prototype.checkPassword = function (pass) {
        return pass === this.password; // Renvoie true si le mot de passe est correct
    };
    Object.defineProperty(User.prototype, "getUsername", {
        // Getter pour obtenir le nom d'utilisateur
        get: function () {
            return this.username; // Renvoie le nom d'utilisateur
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(User.prototype, "setUsername", {
        // Setter pour modifier le nom d'utilisateur
        set: function (newUsername) {
            this.username = newUsername; // Modifie le nom d'utilisateur
        },
        enumerable: false,
        configurable: true
    });
    return User;
}());
// Utilisation de la classe User
var user = new User("JohnDoe", "securePassword123"); // Création d'une instance de User
// Vérification du mot de passe
console.log(user.checkPassword("securePassword123")); // Affiche: true
console.log(user.checkPassword("wrongPassword")); // Affiche: false
// Utilisation des accesseurs get et set
console.log(user.getUsername); // Affiche: JohnDoe
user.setUsername = "JaneDoe"; // Changement du nom d'utilisateur
console.log(user.getUsername); // Affiche: JaneDoe
var Car = /** @class */ (function () {
    function Car(brand, speed) {
        this.brand = brand; // Initialisation de la marque
        this.speed = speed; // Initialisation de la vitesse
    }
    Object.defineProperty(Car.prototype, "getBrand", {
        // Getter pour obtenir la marque
        get: function () {
            return this.brand; // Renvoie la marque
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Car.prototype, "setBrand", {
        // Setter pour modifier la marque de la voiture
        set: function (newBrand) {
            this.brand = newBrand; // Met à jour la marque
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Car.prototype, "getSpeed", {
        // Getter pour obtenir la vitesse
        get: function () {
            return this.speed; // Renvoie la vitesse
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Car.prototype, "setSpeed", {
        // Setter pour modifier la vitesse
        set: function (newSpeed) {
            if (newSpeed < 0) {
                console.log("La voiture ne peut pas avoir une vitesse négative");
            }
            else {
                this.speed = newSpeed; // Met à jour la vitesse
                console.log("Ma", this.brand, "roule à", this.speed, "Km/h");
            }
        },
        enumerable: false,
        configurable: true
    });
    return Car;
}());
// Utilisation de la classe Car
var cars = new Car("Mercedes", 180); // Création d'une instance de Car
console.log(cars.getBrand); // Affiche la marque de la voiture
console.log(cars.getSpeed); // Affiche la vitesse actuelle
cars.setSpeed = 200; // Met à jour la vitesse à 200 Km/h
cars.setSpeed = -50; // Essaie de mettre une vitesse négative
var Student = /** @class */ (function () {
    // Constructeur pour initialiser le nom et le tableau de notes
    function Student(name) {
        this.name = name; // Initialisation du nom
        this.average = 0; // Initialisation de la moyenne à 0
        this.grades = []; // Initialise le tableau des notes
    }
    // Méthode pour ajouter une note
    Student.prototype.addGrade = function (grade) {
        if (grade < 0 || grade > 20) {
            console.log("La note doit être comprise entre 0 et 20");
        }
        else {
            this.grades.push(grade); // Ajoute la note au tableau
            this.setAverage(this.calculateAverage()); // Met à jour la moyenne
            console.log("Note ajoutée :", grade);
        }
    };
    // Méthode pour calculer la moyenne des notes
    Student.prototype.calculateAverage = function () {
        if (this.grades.length === 0) {
            return 0; // Évite la division par zéro si aucune note n'est ajoutée
        }
        var total = this.grades.reduce(function (acc, grade) { return acc + grade; }, 0); // Somme des notes
        return total / this.grades.length; // Calcul de la moyenne
    };
    // Setter pour définir la moyenne
    Student.prototype.setAverage = function (value) {
        this.average = value; // Met à jour la moyenne
    };
    // Getter pour obtenir la moyenne
    Student.prototype.getAverage = function () {
        return this.average; // Renvoie la moyenne
    };
    // Méthode pour afficher les informations de l'étudiant
    Student.prototype.showInfo = function () {
        console.log("Nom de l'étudiant :", this.name);
        console.log("Moyenne :", this.getAverage().toFixed(2));
        console.log("Notes : ".concat(this.grades.join(", ")));
    };
    return Student;
}());
// Utilisation de la classe Student
var student1 = new Student("Alice"); // Création d'une instance de Student
student1.addGrade(10); // Ajoute une note de 85
student1.addGrade(12); // Ajoute une note de 90
student1.addGrade(6); // Ajoute une note de 78
student1.addGrade(21); // Essaye d'ajouter une note invalide
student1.showInfo(); // Affiche les informations de l'étudiant
