const books = {
    book1: {
        id: "book1",
        title: "Calculas",
        author: "john smith",
        course: "math",
        condition: "Good",
        price: 10,
        edition: "3rd Edition"
    },

    book2: {
        id: "book2",
        title: "english grammer",
        author: "jane doe",
        course: "english",
        condition: "Excellent",
        price: 5,
        edition: "3rd Edition"
    },
    book3: {
        id: "book3",
        title: "Database Systems",
        author: "Thomas Connolly",
        course: "BIT 231",
        condition: "Good",
        price: 5,
        edition: "Not specified"
    },

    book4: {
        id: "book4",
        title: "Programming Fundamentals",
        author: "Paul Deitel",
        course: "BIT 101",
        condition: "Very Good",
        price: 7,
        edition: "Not specified"
    }
};

console.log(books);
console.log("Cart:", localStorage.getItem("cart"));
console.log("Books:", books);
console.log("Owner books:", getData("ownerBooks", []));
/*console.log("title:", document.getElementById("title"));
console.log("author:", document.getElementById("author"));
console.log("course:", document.getElementById("course"));
console.log("condition:", document.getElementById("condition"));
console.log("price:", document.getElementById("price"));
console.log("edition:", document.getElementById("edition"));
console.log("Current Page:",window.location.pathname);
console.log("book title element:",document.getElementById("title"));
console.log("stored book:",sessionStorage.getItem("selectedBook"));*/
/*console.log("========== TEXTBOOK EXCHANGE TEST ==========");

// 1. BOOK DETAILS
console.log("\n--- BOOK DETAILS ---");

console.log("showBook function:", typeof showBook);

console.log("Selected Book:",
    sessionStorage.getItem("selectedBook"));

console.log("Title field:",
    document.getElementById("title"));

console.log("Author field:",
    document.getElementById("author"));

console.log("Course field:",
    document.getElementById("course"));

console.log("Condition field:",
    document.getElementById("condition"));

console.log("Price field:",
    document.getElementById("price"));

console.log("Edition field:",
    document.getElementById("edition"));


// 2. CART
console.log("\n--- CART ---");

console.log("Add to Cart:", typeof addToCart);
console.log("Remove from Cart:", typeof removeFromCart);

console.log("Cart Data:",
    JSON.parse(localStorage.getItem("cart") || "[]"));

console.log("Cart Container:",
    document.getElementById("cartItems"));

console.log("Cart Total:",
    document.getElementById("cartTotal"));


// 3. OWNER VIEW
console.log("\n--- OWNER VIEW ---");

console.log("Add Book:", typeof addOwnerBook);
console.log("Delete Book:", typeof deleteOwnerBook);

console.log("Owner Books:",
    JSON.parse(localStorage.getItem("ownerBooks") || "[]"));

console.log("Owner Form:",
    document.getElementById("ownerBookForm"));

console.log("Owner Book List:",
    document.getElementById("ownerBookList"));


// 4. REQUEST SYSTEM
console.log("\n--- REQUEST SYSTEM ---");

console.log("Submit Request:", typeof submitRequest);

console.log("Requests:",
    JSON.parse(localStorage.getItem("requests") || "[]"));

console.log("Request Form:",
    document.getElementById("requestForm"));

console.log("Request Message:",
    document.getElementById("requestMessage"));


// 5. OWNER REQUEST MANAGEMENT
console.log("\n--- REQUEST MANAGEMENT ---");

console.log("Display Requests:", typeof displayRequests);
console.log("Update Request:", typeof updateRequest);

console.log("Incoming Requests:",
    document.getElementById("incomingRequests"));


// 6. LOGIN AND SIGN UP
console.log("\n--- LOGIN & SIGN UP ---");

console.log("Login Form:",
    document.getElementById("loginForm"));

console.log("Sign Up Form:",
    document.getElementById("signupForm"));

console.log("Validation Function:", typeof validateForm);


// 7. RATINGS
console.log("\n--- RATINGS ---");

console.log("Rating Function:", typeof submitRating);

console.log("Stored Ratings:",
    JSON.parse(localStorage.getItem("ratings") || "[]"));

console.log("Rating Form:",
    document.getElementById("ratingForm"));


// 8. NOTIFICATIONS
console.log("\n--- NOTIFICATIONS ---");

console.log("Notification Function:", typeof notifyUser);


console.log("\n========== TEST COMPLETED ==========");*/
let deleteButtons = document.querySelectorAll(".book button:nth-of-type(2)");

deleteButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let book = button.closest(".book");

        book.remove();

    });

});




let acceptButtons = document.querySelectorAll(".request button:first-of-type");

acceptButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let request = button.closest(".request");

        let status = request.querySelector(".status");

        status.textContent = "Accepted";

    });

});




let rejectButtons = document.querySelectorAll(".request button:last-of-type");

rejectButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let request = button.closest(".request");

        let status = request.querySelector(".status");

        status.textContent = "Rejected";

    });

});
//try out the js function
let storeInfo="";
let info="";
function showBook(info){
    switch(info){
        case "book1":
            storeInfo={
                id:"book1",
                title: "Introduction to calculas",
                author: "john smith",
                course: "Math",
                edition: "3rd",
                price: "10 jd",
                condition: "good condition"
            };
            break;
            case "book2":
            storeInfo={
                id:"book2",
                title: "english grammer",
                author: "jane doe",
                course: "english",
                edition: "3rd",
                price: "5 jd",
                condition: "excellent condition"
            };
            break;
    }
    sessionStorage.setItem("selectedBook",JSON.stringify(storeInfo));
    
    window.location.href="Bookdetails.html";
}
let selectedBook=JSON.parse(sessionStorage.getItem("selectedBook"));
if (document.getElementById("title")&&selectedBook){
    document.getElementById("title").value=selectedBook.title;
    document.getElementById("author").value=selectedBook.author;
    document.getElementById("course").value=selectedBook.course;
    document.getElementById("edition").value=selectedBook.edition;
    document.getElementById("price").value=selectedBook.price;
    document.getElementById("condition").value=selectedBook.condition;
}



// Helper to retrieve stored data safely
function getData(key, fallback = []) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data ?? fallback;
    } catch {
        return fallback;
    }
}


function displayBookDetails() {

    let selectedBook = JSON.parse(
        sessionStorage.getItem("selectedBook")
    );

    if (!selectedBook) return;

    const fields = [
        "title",
        "author",
        "course",
        "condition",
        "price",
        "edition"
    ];

    fields.forEach(function(field) {

        const element = document.getElementById(field);

        if (element) {
            element.value = selectedBook[field] ?? "";
        }

    });
}


// ===================================
// 4. CART FUNCTIONALITY
// ===================================

function addToCart(bookId) {

    let cart = getData("cart", []);

    // Look in suggested and owner-listed books
    let allBooks = [
        ...Object.values(books),
        ...getData("ownerBooks", [])
    ];

    let selected = allBooks.find(
        book => book.id === bookId
    );

    if (!selected) return;

    if (cart.some(book => book.id === bookId)) {
        alert("This book is already in your cart!");
        return;
    }

    cart.push(selected);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

    alert("Book added to cart!");
}


function removeFromCart(bookId) {

    let cart = getData("cart", []);
    console.log("cart before removal:",cart);
    console.log("book id to remove:",bookId);

    cart = cart.filter(book => book.id !== bookId);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
    console.log("cart after removal:",cart)
}


function displayCart() {

    const container = document.getElementById("cart-item");

    if (!container) return;

    let cart = getData("cart", []);

    container.replaceChildren();

    let total = 0;

    cart.forEach(function(book) {

        let item = document.createElement("div");
        item.className = "cart-item";

        let title = document.createElement("h4");
        title.textContent = book.title;

        let price = document.createElement("p");

        let bookPrice = Number.parseFloat(book.price) || 0;

        price.textContent = bookPrice + " JD";

        let remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.addEventListener("click", function() {
            removeFromCart(book.id);
        });

        item.append(title, price, remove);

        container.appendChild(item);

        total += bookPrice;

    });

    // Update cart summary

    const countElement = document.getElementById("cartCount");
    const totalElement = document.getElementById("cartTotal");

    if (countElement) {
        countElement.textContent = cart.length;
    }

    if (totalElement) {
        totalElement.textContent = total.toFixed(2) + " JD";
    }

}

function submitCartRequest() {

    let cart = getData("cart", []);

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your textbook request has been sent successfully!");

    // Clear cart
    localStorage.setItem("cart", JSON.stringify([]));

    // Update cart display and summary
    displayCart();
}


function addOwnerBook(event) {

    event.preventDefault();

    const form = event.currentTarget;

    const newBook = {
        id: "owner-" + Date.now(),
        title: form.elements["title"].value.trim(),
        author: form.elements["author"].value.trim(),
        course: form.elements["course"].value.trim(),
        condition: form.elements["condition"].value,
        price: Number(form.elements["price"].value),
        edition: form.elements["edition"].value.trim()
    };

    if (!newBook.title || !newBook.author ||
        !newBook.course || !newBook.edition ||
        !Number.isFinite(newBook.price) ||
        newBook.price < 0) {
        alert("Please enter valid book information.");
        return;
    }

    let ownerBooks = getData("ownerBooks", []);

    ownerBooks.push(newBook);

    localStorage.setItem(
        "ownerBooks",
        JSON.stringify(ownerBooks)
    );

    form.reset();

    displayOwnerBooks();

    alert("Your book has been listed!");
}


function displayOwnerBooks() {

    const container = document.getElementById("ownerBookList");

    if (!container) return;

    // Get both suggested books and owner-added books
    let ownerBooks = getData("ownerBooks", []);

    let allBooks = [
        ...Object.values(books),
        ...ownerBooks
    ];

    container.replaceChildren();

    allBooks.forEach(function(book) {

        let item = document.createElement("div");
        item.className = "book";

        let title = document.createElement("h4");
        title.textContent = book.title;

        let author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        let course = document.createElement("p");
        course.textContent = "Course: " + book.course;

        let condition = document.createElement("p");
        condition.textContent = "Condition: " + book.condition;

        let price = document.createElement("p");
        price.textContent = "Price: " + book.price + " JD";

        let addButton = document.createElement("button");
        addButton.textContent = "Add to Cart";

        addButton.addEventListener("click", function() {
            addToCart(book.id);
        });

        item.append(
            title,
            author,
            course,
            condition,
            price,
            addButton
        );

        // Delete only books added by the owner
        if (ownerBooks.some(b => b.id === book.id)) {

            let removeButton = document.createElement("button");
            removeButton.textContent = "Delete";

            removeButton.addEventListener("click", function() {
                deleteOwnerBook(book.id);
            });

            item.appendChild(removeButton);
        }

        container.appendChild(item);

    });
}


function deleteOwnerBook(bookId) {

    let ownerBooks = getData("ownerBooks", []);

    ownerBooks = ownerBooks.filter(
        book => book.id !== bookId
    );

    localStorage.setItem(
        "ownerBooks",
        JSON.stringify(ownerBooks)
    );
    

    displayOwnerBooks();
}


// ===================================
// 6. TEXTBOOK REQUEST SYSTEM
// ===================================

function submitRequest(event) {

    event.preventDefault();

    const form = event.currentTarget;

    let selectedBook = JSON.parse(
        sessionStorage.getItem("selectedBook")
    );

    if (!selectedBook) {
        alert("Please select a book first.");
        return;
    }

    let request = {
        id: "request-" + Date.now(),
        book: selectedBook,
        requester: form.elements["requester"].value.trim(),
        email: form.elements["email"].value.trim(),
        phone: form.elements["phone"].value.trim(),
        message: form.elements["message"].value.trim(),
        status: "Pending"
    };

    if (!request.requester || !request.email ||
        !request.phone) {
        alert("Please complete the required fields.");
        return;
    }

    let requests = getData("requests", []);

    requests.push(request);

    localStorage.setItem(
        "requests",
        JSON.stringify(requests)
    );

    const message = document.getElementById("requestMessage");

    if (message) {
        message.textContent = "Your request has been submitted!";
    }

    form.reset();
}

// =====================================
// HANDOVER AND RETURN
// =====================================

// Confirm Textbook Handover
function confirmHandover(event) {

    event.preventDefault();

    let bookTitle = document.getElementById("book-title").value;
    let ownerName = document.getElementById("owner-name").value;
    let studentName = document.getElementById("student-name").value;
    let handoverDate = document.getElementById("handover-date").value;
    let location = document.getElementById("handover-location").value;
    let condition = document.getElementById("book-condition").value;

    if (!bookTitle || !ownerName || !studentName ||
        !handoverDate || !location || !condition) {
        alert("Please complete all handover details.");
        return;
    }

    let exchanges = JSON.parse(localStorage.getItem("exchanges")) || [];

    let exchange = {
        id: Date.now(),
        bookTitle: bookTitle,
        ownerName: ownerName,
        studentName: studentName,
        handoverDate: handoverDate,
        location: location,
        bookCondition: condition,
        handoverStatus: "Handed Over",
        returnStatus: "Awaiting Return"
    };

    exchanges.push(exchange);

    localStorage.setItem("exchanges", JSON.stringify(exchanges));

    alert("Handover confirmed successfully!");

    event.target.reset();

    displayExchangeStatus();
}


// Confirm Textbook Return
function confirmReturn(event) {

    event.preventDefault();

    let bookTitle = document.getElementById("return-book").value;
    let returnDate = document.getElementById("return-date").value;
    let condition = document.getElementById("return-condition").value;
    let notes = document.getElementById("return-notes").value;

    if (!bookTitle || !returnDate || !condition) {
        alert("Please complete all required return details.");
        return;
    }

    let exchanges = JSON.parse(localStorage.getItem("exchanges")) || [];

    let exchange = exchanges.find(item =>
        item.bookTitle.toLowerCase() === bookTitle.toLowerCase() &&
        item.returnStatus === "Awaiting Return"
    );

    if (!exchange) {
        alert("No pending handover found for this textbook.");
        return;
    }

    exchange.returnDate = returnDate;
    exchange.returnCondition = condition;
    exchange.returnNotes = notes;
    exchange.returnStatus = "Returned";
    exchange.exchangeStatus = "Completed";

    localStorage.setItem("exchanges", JSON.stringify(exchanges));

    alert("Textbook return confirmed successfully!");

    event.target.reset();

    displayExchangeStatus();
}


// Display Exchange Status
function displayExchangeStatus() {

    let exchanges = JSON.parse(localStorage.getItem("exchanges")) || [];

    let statusSection = document.querySelector(".exchange-status");

    statusSection.innerHTML = "<h3>Exchange Status</h3>";

    if (exchanges.length === 0) {
        statusSection.innerHTML += "<p>No exchanges recorded yet.</p>";
        return;
    }

    exchanges.forEach(exchange => {

        let status = exchange.exchangeStatus ||
            exchange.returnStatus ||
            exchange.handoverStatus;

        statusSection.innerHTML += `
            <p><strong>${exchange.bookTitle}</strong></p>
            <p>Owner: ${exchange.ownerName}</p>
            <p>Receiving Student: ${exchange.studentName}</p>
            <p>Status: ${status}</p>
            <hr>
        `;
    });
}


// Load saved exchanges when the page opens
document.addEventListener("DOMContentLoaded", function() {
    displayExchangeStatus();

    let forms = document.querySelectorAll("#handover-return form");

    forms[0].addEventListener("submit", confirmHandover);
    forms[1].addEventListener("submit", confirmReturn);
});

// ===================================
// 7. OWNER - VIEW REQUESTS
// ===================================

function displayRequests() {

    const container = document.getElementById("incomingRequests");

    if (!container) return;

    let requests = getData("requests", []);

    container.replaceChildren();

    requests.forEach(function(request) {

        let item = document.createElement("div");

        let details = document.createElement("p");

        details.textContent =
            "Book: " + request.book.title +
            " | Requester: " + request.requester +
            " | Status: " + request.status;

        item.appendChild(details);

        if (request.status === "Pending") {

            ["Accepted", "Rejected"].forEach(function(status) {

                let button = document.createElement("button");

                button.textContent = status;

                button.addEventListener("click", function() {
                    updateRequest(request.id, status);
                });

                item.appendChild(button);

            });

        }

        container.appendChild(item);

    });
}


function updateRequest(requestId, status) {

    let requests = getData("requests", []);

    let request = requests.find(
        item => item.id === requestId
    );

    if (!request) return;

    request.status = status;

    localStorage.setItem(
        "requests",
        JSON.stringify(requests)
    );

    displayRequests();

    alert("Request " + status.toLowerCase() + "!");
}


// ===================================
// 8. LOGIN AND SIGN-UP VALIDATION
// ===================================

function validateForm(event) {

    const form = event.currentTarget;

    if (!form.checkValidity()) {

        event.preventDefault();
        form.reportValidity();

        return;
    }

    // This validates the fields only.
    // Actual account authentication requires a backend.
}


function submitRating(event) {

    event.preventDefault();

    const form = event.currentTarget;

    let name = form.elements["student-name"].value.trim();
    let rating = Number(form.elements["rating"].value);
    let review = form.elements["review"].value.trim();

    if (!name || !review || rating < 1 || rating > 5) {
        alert("Please complete all rating fields.");
        return;
    }

    let ratings = getData("ratings", []);

    ratings.push({
        name: name,
        rating: rating,
        review: review,
        date: new Date().toISOString()
    });

    localStorage.setItem("ratings", JSON.stringify(ratings));

    displayRatings();

    alert("Thank you for your rating!");

    form.reset();
}


function displayRatings() {

    const container = document.getElementById("dynamicReviews");

    if (!container) return;

    let ratings = getData("ratings", []);

    container.replaceChildren();

    ratings.forEach(function(item) {

        let reviewBox = document.createElement("div");
        reviewBox.className = "review";

        let name = document.createElement("h4");
        name.textContent = item.name;

        let stars = document.createElement("p");
        stars.textContent = "Rating: " + "★".repeat(item.rating);

        let review = document.createElement("p");
        review.textContent = item.review;

        reviewBox.append(name, stars, review);

        container.appendChild(reviewBox);

    });
}

function handleLogin(event){
    event.preventDefault();
    const email=document.getElementById("Email").value.trim();
    const password=document.getElementById("Password").value;
    const savedEmail=localStorage.getItem("userEmail");
    const savedPassword=localStorage.getItem("userPassword");
    if (email ===""||password===""){
        alert("Please Fill in All Fields.");
        return;
    }
    if(email===savedEmail&&password===savedPassword){
        alert("Login Successful!");
        window.location.href="Home.html";
    }
    else{
        alert("Incorrect email or password.");
    }
}
function handleSignup(event) {

    event.preventDefault();

    const email=document.getElementById("emailSign").value.trim();
    const password=document.getElementById("passwordSign").value;
    if (email===""||password==="") {
        alert("please fill in all fields");
        return;
    }
    localStorage.setItem("userEmail",email);
    localStorage.setItem("userPassword",password);
    alert("Account Created Successfully");
    window.location.href="Home.html";
}

// ===================================
// 10. PAGE INITIALIZATION
// ===================================

document.addEventListener("DOMContentLoaded", function() {

    displayBookDetails();

    displayCart();

    displayOwnerBooks();

    displayRequests();
    document.querySelectorAll(".BtnEdit").forEach(button =>{
        button.addEventListener("click",function(){
            console.log("edit button clicked!");
        });
    });
    document.querySelectorAll(".Btndelete").forEach(button=>{
        button.addEventListener("click",function(){
            console.log("delete button clicked!");
        });
    });
    document.querySelectorAll(".Btndelete").forEach(button=>{
        button.addEventListener("click",function(){
        deleteOwnerBook(this.dataset.id);
    });
    });
    document.addEventListener("click",function(event){
        let button=event.target.closest(".remove");
        if (button){
            let bookId=button.dataset.id;
            removeFromCart(bookId);
        }
    });
    document.getElementById("sendRequestBtn")
    ?.addEventListener("click", submitCartRequest);
    
    // CONFIRM TEXTBOOK
const confirmButton = document.getElementById("Confirmtextbook");

if (confirmButton) {
    confirmButton.addEventListener("click", function() {

        let selectedBook = JSON.parse(
            sessionStorage.getItem("selectedBook")
        );

        if (!selectedBook) {
            alert("No textbook selected!");
            return;
        }

        addToCart(selectedBook.id);

        window.location.href = "OwnerView.html";
    });
}

    const ownerForm = document.getElementById("ownerBookForm");

    if (ownerForm) {
        ownerForm.addEventListener("submit", addOwnerBook);
    }

    const requestForm = document.getElementById("requestForm");

    if (requestForm) {
        requestForm.addEventListener("submit", submitRequest);
    }

    const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
    
}

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", handleSignup);
}

    const ratingForm = document.getElementById("ratingForm");

    if (ratingForm) {
        ratingForm.addEventListener("submit", submitRating);
    }
    displayRatings();
    // Handle all add-to-cart buttons
    document.querySelectorAll("[data-add-cart]").forEach(function(button) {

        button.addEventListener("click", function() {
            addToCart(button.dataset.addCart);
        });

    });
    const logoutButton = document.getElementById("logoutBtn");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        sessionStorage.removeItem("bookloopLoggedIn");

        alert("You have logged out successfully!");

        window.location.href = "Home.html";

    });

}

});
document.addEventListener("DOMContentLoaded", function () {

    let bookForm = document.getElementById("bookRequestForm");
    let detailsForm = document.getElementById("requestDetailsForm");
    let contactForm = document.getElementById("studentContactForm");
    let submitButton = document.querySelector('button[type="submit"]');

    submitButton.addEventListener("click", function (event) {

        event.preventDefault();

        // Collect information from all three forms
        let request = {
            bookInformation: Object.fromEntries(
                new FormData(bookForm).entries()
            ),

            requestDetails: Object.fromEntries(
                new FormData(detailsForm).entries()
            ),

            contactInformation: Object.fromEntries(
                new FormData(contactForm).entries()
            )
        };

        // Get existing requests
        let requests = JSON.parse(
            localStorage.getItem("textbookRequests")
        ) || [];

        // Store the new request
        requests.push(request);

        localStorage.setItem(
            "textbookRequests",
            JSON.stringify(requests)
        );

        alert("Your textbook request has been stored successfully!");

        // Clear all three forms
        bookForm.reset();
        detailsForm.reset();
        contactForm.reset();

    });

});
