// Contact Manager

const prompt = require("prompt-sync")();

function printInfo() {
  console.log("------------------------");
  console.log("Contact Managment System");
  console.log("------------------------");
  console.log("1. Add a Contact");
  console.log("2. Delete a Contact");
  console.log("3. View Contacts");
  console.log("4. Search Contacts");
  console.log("------------------------");

  console.log("5. Exit");
  console.log("------------------------");
}

function addContact() {
  const name = prompt("Name: ");
  const email = prompt("Email: ");
  const date = prompt("Enter date of birth(xx.xx.xxxx): ");
  const contact = {
    name: name,
    date: date,
    email: email,
  };
  contacts.push(contact);
  console.log("Added contact!");
  console.log("Current contacts:", contacts);
}

function deleteContact() {
  if (contacts.length === 0) {
    console.log("No contacts to delete.");
    return;
  }
  console.log("------------------------");
  console.log("Contacts IDs");
  console.log("------------------------");

  for (let i = 0; i < contacts.length; i++) {
    const contact = contacts[i];
    console.log((i + 1).toString() + ":", contact.name);
  }
  const number = parseInt(prompt("Enter an ID: "));
  if (isNaN(number) || number < 1 || number > contacts.length) {
    console.log("Invalid ID.");
    return;
  }
  const removed = contacts.splice(number - 1, 1)[0];
  console.log(`Removed contact: ${removed.name}`);
}

function searchContact() {
  const searchString = prompt("Search: ").toLowerCase();
  const results = [];

  for (let contact of contacts) {
    if (contact.name.toLowerCase().includes(searchString))
      results.push(contact);
  }

  if (results.length === 0) {
    console.log("No contacts found.");
  } else {
    listContacts(results);
  }
}

function listContacts(contacts) {
  if (contacts.length === 0) {
    console.log("No contacts listed.");
    return;
  }

  for (let contact of contacts) {
    console.log("CONTACT:");
    console.log("------------------------");
    console.log("Name: ", contact.name);
    console.log("Email: ", contact.email);
    console.log("Date of birth: ", contact.date);
    console.log("------------------------");
  }
}

const contacts = [];
let keepGoing = true;

printInfo();

while (keepGoing) {
  const number = prompt("Enter an operation (1-5): ");
  switch (number) {
    case "1":
      addContact();
      break;
    case "2":
      deleteContact();
      break;
    case "3":
      listContacts(contacts); // pass contacts
      break;
    case "4":
      searchContact();
      break;
    case "5":
      keepGoing = false;
      process.exit();
      break;
    default:
      console.log("Unknown");
  }
}
