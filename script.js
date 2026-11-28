
// ==========================================
// LIBTRACK - SMART CAMPUS LIBRARY MANAGEMENT
// ==========================================


// 1. BOOK DATABASE

const defaultBooks = [
    {
        title: "Java Programming",
        author: "Herbert Schildt",
        total: 10,
        available: 5
    },
    {
        title: "Python Crash Course",
        author: "Eric Matthes",
        total: 8,
        available: 2
    },
    {
        title: "Data Structures and Algorithms",
        author: "Narasimha Karumanchi",
        total: 6,
        available: 0
    },
    {
        title: "Operating System Concepts",
        author: "Abraham Silberschatz",
        total: 12,
        available: 9
    },
    {
        title: "Database System Concepts",
        author: "Henry F. Korth",
        total: 5,
        available: 1
    },
    {
        title: "Computer Networks",
        author: "Andrew S. Tanenbaum",
        total: 10,
        available: 7
    }
];


// 2. STUDY SPACE DATABASE

const defaultSpaces = [
    {
        id: "group",
        name: "Group Study Area",
        type: "group",
        total: 30,
        occupied: 18
    },
    {
        id: "individual",
        name: "Quiet Individual Study Zone",
        type: "individual",
        total: 40,
        occupied: 25
    }
];


// 3. LOAD DATA FROM LOCAL STORAGE

function loadData(key, defaultData) {

    const savedData = localStorage.getItem(key);

    if (savedData === null) {
        return defaultData;
    }

    try {
        const parsedData = JSON.parse(savedData);

        if (!Array.isArray(parsedData)) {
            return defaultData;
        }

        return parsedData;

    } catch (error) {
        return defaultData;
    }
}


let books = loadData("libtrackBooks", defaultBooks);

let spaces = loadData("libtrackSpaces", defaultSpaces);


// 4. SAVE DATA

function saveBooks() {

    localStorage.setItem(
        "libtrackBooks",
        JSON.stringify(books)
    );

}


function saveSpaces() {

    localStorage.setItem(
        "libtrackSpaces",
        JSON.stringify(spaces)
    );

}


// 5. LIBRARY OPENING AND CLOSING STATUS

function updateLibraryStatus() {

    const now = new Date();

    const day = now.getDay();

    const currentTime =
        now.getHours() * 60 + now.getMinutes();

    const openingTime = 9 * 60;

    const closingTime = 18 * 60;

    const isOpen =
        day !== 0 &&
        currentTime >= openingTime &&
        currentTime < closingTime;

    const status = document.getElementById("libraryStatus");

    const todayStatus = document.getElementById("todayStatus");

    if (isOpen) {

        status.textContent = "🟢 LIBRARY IS OPEN";

        todayStatus.textContent =
            "The library is currently open. Happy studying!";

    } else {

        status.textContent = "🔴 LIBRARY IS CLOSED";

        todayStatus.textContent =
            "The library is currently closed.";

    }

}


// 6. DISPLAY BOOKS

function displayBooks(bookArray = books) {

    const bookList = document.getElementById("bookList");

    bookList.innerHTML = "";

    if (bookArray.length === 0) {

        bookList.textContent = "No books found.";

        return;

    }

    bookArray.forEach(book => {

        const card = document.createElement("div");

        card.className = "book-card";

        const title = document.createElement("h3");

        title.textContent = book.title;

        const author = document.createElement("p");

        author.textContent = "Author: " + book.author;

        const quantity = document.createElement("p");

        quantity.textContent =
            "Available Copies: " + book.available;

        const total = document.createElement("p");

        total.textContent =
            "Total Copies: " + book.total;

        const status = document.createElement("p");

        if (book.available === 0) {

            status.textContent = "Out of Stock";

            status.className = "unavailable";

        } else if (book.available <= 2) {

            status.textContent = "Low Stock";

            status.className = "low-stock";

        } else {

            status.textContent = "Available";

            status.className = "available";

        }

        card.appendChild(title);

        card.appendChild(author);

        card.appendChild(quantity);

        card.appendChild(total);

        card.appendChild(status);

        bookList.appendChild(card);

    });

}


// 7. DISPLAY STUDY SPACES

function displaySpaces() {

    const groupContainer =
        document.getElementById("groupSpaces");

    const individualContainer =
        document.getElementById("individualSpaces");

    groupContainer.innerHTML = "";

    individualContainer.innerHTML = "";

    spaces.forEach(space => {

        const available = space.total - space.occupied;

        const card = document.createElement("div");

        card.className = "space-card";

        const title = document.createElement("h3");

        title.textContent = space.name;

        const description = document.createElement("p");

        description.textContent =
            space.type === "group"
            ? "For teamwork and group discussions."
            : "For peaceful and silent individual study.";

        const seatNumber = document.createElement("p");

        seatNumber.className = "seat-number";

        seatNumber.textContent = available;

        const seatLabel = document.createElement("p");

        seatLabel.textContent = "Seats currently available";

        const occupancy = document.createElement("p");

        occupancy.textContent =
            "Occupied: " + space.occupied +
            " / " + space.total;

        const status = document.createElement("p");

        status.className = "space-status";

        if (available > 0) {

            status.textContent = "● Space Available";

            status.classList.add("open");

        } else {

            status.textContent = "● Currently Full";

            status.classList.add("full");

        }

        // Demo occupancy controls
        const takeButton = document.createElement("button");

        takeButton.textContent = "+ Occupy Seat";

        takeButton.style.marginTop = "12px";

        takeButton.style.marginRight = "6px";

        takeButton.disabled = available === 0;

        takeButton.addEventListener("click", () => {

            if (space.occupied < space.total) {

                space.occupied++;

                saveSpaces();

                refreshDashboard();

            }

        });


        const freeButton = document.createElement("button");

        freeButton.textContent = "- Free Seat";

        freeButton.style.marginTop = "12px";

        freeButton.disabled = space.occupied === 0;

        freeButton.addEventListener("click", () => {

            if (space.occupied > 0) {

                space.occupied--;

                saveSpaces();

                refreshDashboard();

            }

        });


        card.appendChild(title);

        card.appendChild(description);

        card.appendChild(seatNumber);

        card.appendChild(seatLabel);

        card.appendChild(occupancy);

        card.appendChild(status);

        card.appendChild(takeButton);

        card.appendChild(freeButton);


        if (space.type === "group") {

            groupContainer.appendChild(card);

        } else {

            individualContainer.appendChild(card);

        }

    });

}


// 8. UPDATE DASHBOARD STATISTICS

function updateDashboard() {

    const totalBooks = books.reduce(
        (sum, book) => sum + book.total,
        0
    );

    const availableBooks = books.reduce(
        (sum, book) => sum + book.available,
        0
    );

    const lowStock = books.filter(
        book => book.available <= 2
    ).length;

    const freeSeats = spaces.reduce(
        (sum, space) => sum + (space.total - space.occupied),
        0
    );

    document.getElementById("totalBooks").textContent =
        totalBooks;

    document.getElementById("availableBooks").textContent =
        availableBooks;

    document.getElementById("freeSeats").textContent =
        freeSeats;

    document.getElementById("lowStock").textContent =
        lowStock;

}


// 9. RESTOCKING ALERTS

function displayRestockAlerts() {

    const restockList =
        document.getElementById("restockList");

    restockList.innerHTML = "";

    const lowBooks = books.filter(
        book => book.available <= 2
    );

    if (lowBooks.length === 0) {

        restockList.textContent =
            "All books have sufficient stock.";

        return;

    }

    lowBooks.forEach(book => {

        const item = document.createElement("div");

        item.className = "restock-item";

        item.textContent =
            book.title +
            " - Only " + book.available +
            " copies available. Restocking required!";

        restockList.appendChild(item);

    });

}


// 10. SEARCH BOOKS

document.getElementById("searchInput").addEventListener(
    "input",
    function () {

        const searchValue = this.value.toLowerCase();

        const filteredBooks = books.filter(book =>

            book.title.toLowerCase().includes(searchValue) ||

            book.author.toLowerCase().includes(searchValue)

        );

        displayBooks(filteredBooks);

    }
);


// 11. ADD NEW BOOK

document.getElementById("bookForm").addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const title =
            document.getElementById("bookTitle").value.trim();

        const author =
            document.getElementById("bookAuthor").value.trim();

        const total =
            Number(document.getElementById("bookQuantity").value);

        const available =
            Number(document.getElementById("bookAvailable").value);

        const message =
            document.getElementById("formMessage");


        if (
            !title ||
            !author ||
            !Number.isInteger(total) ||
            !Number.isInteger(available) ||
            total < 1 ||
            available < 0 ||
            available > total
        ) {

            message.textContent = "Please enter valid book details.";

            return;

        }


        const existingBook = books.find(

            book => book.title.toLowerCase() === title.toLowerCase()

        );


        if (existingBook) {

            message.textContent =
                "This book already exists in the library.";

            return;

        }


        books.push({

            title: title,

            author: author,

            total: total,

            available: available

        });


        saveBooks();

        refreshDashboard();

        this.reset();

        message.textContent =
            "Book successfully added to LIBTRACK!";

    }
);


// 12. UPDATE STUDY SPACE OCCUPANCY

document.getElementById("spaceForm").addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const type =
            document.getElementById("spaceType").value;

        const total =
            Number(document.getElementById("spaceTotal").value);

        const occupied =
            Number(document.getElementById("spaceOccupied").value);

        const message =
            document.getElementById("spaceMessage");


        if (
            !Number.isInteger(total) ||
            !Number.isInteger(occupied) ||
            total < 1 ||
            occupied < 0 ||
            occupied > total
        ) {

            message.textContent =
                "Please enter valid seat quantities.";

            return;

        }


        const space = spaces.find(
            item => item.type === type
        );

        if (!space) {

            message.textContent = "Study space not found.";

            return;

        }


        space.total = total;

        space.occupied = occupied;


        saveSpaces();

        refreshDashboard();

        this.reset();

        message.textContent =
            "Study space availability updated successfully!";

    }
);


// 13. REFRESH ALL DASHBOARD SECTIONS

function refreshDashboard() {

    displayBooks();

    displaySpaces();

    updateDashboard();

    displayRestockAlerts();

}


// 14. START LIBTRACK

updateLibraryStatus();

refreshDashboard();


// Update library status every minute

setInterval(updateLibraryStatus, 60000);
