
// Arrays
let posts = [];
let friends = ["Rahul", "Priya", "Amit"];
let messages = [];
let notifications = [];


// 1. NAVIGATION
function showPage(page) {

    let pages = document.getElementsByClassName("page");

    for (let i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
    }

    document.getElementById(page).style.display = "block";
}


// 2. CREATE POST
function createPost() {

    let text = document.getElementById("postInput").value;

    if (text == "") {
        alert("Write something!");
    }
    else {
        posts.push(text);
        document.getElementById("postInput").value = "";
        displayPosts();
    }
}


// 3. DISPLAY POSTS
function displayPosts() {

    let container = document.getElementById("postsContainer");

    container.innerHTML = "";

    for (let i = 0; i < posts.length; i++) {

        container.innerHTML +=
        "<div class='post'>" +
        "<p>" + posts[i] + "</p>" +
        "<button onclick='likePost()'>Like</button>" +
        "<button onclick='commentPost()'>Comment</button>" +
        "<button onclick='sharePost()'>Share</button>" +
        "</div>";
    }
}


// 4. LIKE
function likePost() {
    alert("Post liked!");
    notifications.push("Someone liked your post");
}


// 5. COMMENT
function commentPost() {

    let comment = prompt("Enter comment:");

    if (comment != null && comment != "") {
        alert("Comment added!");
        notifications.push("Someone commented on your post");
    }
}


// 6. SHARE
function sharePost() {
    alert("Post shared successfully!");
}


// 7. EDIT PROFILE
function editProfile() {

    let name = prompt("Enter your name:");
    let bio = prompt("Enter your bio:");

    if (name != null && name != "") {
        document.getElementById("profileName").innerHTML = name;
    }

    if (bio != null) {
        document.getElementById("profileBio").innerHTML = bio;
    }
}


// 8. ADD FRIEND
function addFriend() {

    let name = prompt("Enter friend's name:");

    if (name != null && name != "") {
        friends.push(name);
        displayFriends();
        notifications.push(name + " sent a friend request");
    }
}


// DISPLAY FRIENDS
function displayFriends() {

    let list = document.getElementById("friendsList");

    list.innerHTML = "";

    for (let i = 0; i < friends.length; i++) {
        list.innerHTML += "<p>" + friends[i] + "</p>";
    }
}


// 9. SELECT CHAT
let currentChat = "";

function selectChat(name) {

    currentChat = name;

    document.getElementById("chatName").innerHTML = name;

    displayMessages();
}


// SEND MESSAGE
function sendMessage() {

    let text = document.getElementById("messageInput").value;

    if (currentChat == "") {
        alert("Select a conversation!");
    }
    else if (text == "") {
        alert("Write a message!");
    }
    else {
        messages.push(currentChat + ": " + text);
        document.getElementById("messageInput").value = "";
        displayMessages();
    }
}


// DISPLAY MESSAGES
function displayMessages() {

    let container = document.getElementById("messageContainer");

    container.innerHTML = "";

    for (let i = 0; i < messages.length; i++) {
        container.innerHTML += "<p>" + messages[i] + "</p>";
    }
}


// 10. NOTIFICATIONS
function displayNotifications() {

    let list = document.getElementById("notificationList");

    list.innerHTML = "";

    for (let i = 0; i < notifications.length; i++) {
        list.innerHTML += "<p>" + notifications[i] + "</p>";
    }
}


// 11. SEARCH
function searchContent() {

    let search = document.getElementById("searchInput").value.toLowerCase();

    let result = "";

    for (let i = 0; i < posts.length; i++) {
        if (posts[i].toLowerCase().includes(search)) {
            result += posts[i] + "\n";
        }
    }

    for (let i = 0; i < friends.length; i++) {
        if (friends[i].toLowerCase().includes(search)) {
            result += friends[i] + "\n";
        }
    }

    if (result == "") {
        alert("No results found!");
    }
    else {
        alert(result);
    }
}


// 12. LOGOUT
function logout() {
    alert("Logged out successfully!");
    showPage("home");
}


// 13. BANNER
function changeBanner() {

    let banner = document.querySelector(".banner h2");

    if (banner.innerHTML == "Connect With Friends") {
        banner.innerHTML = "Share Your Moments";
    }
    else {
        banner.innerHTML = "Connect With Friends";
    }
}


// INITIAL DISPLAY
displayPosts();
displayFriends();

setInterval(changeBanner, 3000);
s