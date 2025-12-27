const roomsData = {
    deluxe: {
        title: "Deluxe Room",
        price: "150",
        img: "Detailes Image/Deluxe Room.jpg",
        size: "35 m²",
        guests: "2 guests",
        bed: "King Size Bed",
        desc: "Relax in our elegantly designed Deluxe Room. Perfect for couples or business travelers, featuring city views, a dedicated workspace, and a marble bathroom."
    },
    executive: {
        title: "Executive Suite",
        price: "260",
        img: "Detailes Image/Executive Suite.jpg",
        size: "65 m²",
        guests: "4 guests",
        bed: "King Bed + Sofa Bed",
        desc: "Our Executive Suite offers unparalleled luxury with a separate living area, dining space, and bedroom. Premium furnishings and exclusive lounge access included."
    },
    villa: {
        title: "Private Pool Villa",
        price: "480",
        img: "Detailes Image/Private Pool Villa.jpg",
        size: "120 m²",
        guests: "6 guests",
        bed: "2 King Beds",
        desc: "Experience ultimate privacy in our Pool Villa. Features include a private temperature-controlled pool, tropical garden, outdoor rain shower, and butler service."
    },
    family: {
        title: "Family Garden Suite",
        price: "320",
        img: "Detailes Image/Family Garden Suite.jpg",
        size: "80 m²",
        guests: "5 guests",
        bed: "2 Queen + 1 Single",
        desc: "Located on the ground floor for easy access, this suite opens directly onto the resort gardens. Includes a play area for kids and spacious seating."
    },
    penthouse: {
        title: "Ocean View Penthouse",
        price: "750",
        img: "Detailes Image/Ocean View Penthouse.jpg",
        size: "150 m²",
        guests: "2 guests",
        bed: "California King",
        desc: "The jewel of Royal Hotel. This penthouse features floor-to-ceiling windows with panoramic ocean views, a private jacuzzi terrace, and premium bar."
    },
    twin: {
        title: "Superior Twin Room",
        price: "120",
        img: "Detailes Image/Superior Twin Room.jpg",
        size: "30 m²",
        guests: "2 guests",
        bed: "2 Twin Beds",
        desc: "Bright and airy room equipped with two comfortable twin beds. Ideal for friends traveling together, featuring modern decor and all essential amenities."
    }
};

const modal = document.getElementById('roomModal');
const hamb = document.getElementById("hamb");
const navLinksContainer = document.querySelector(".nav-links-container");
const loginButton = document.getElementById("loginButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const logoutButton = document.getElementById("logoutButton");
const usernameDisplay = document.getElementById("usernameDisplay");

if (hamb && navLinksContainer) {
    hamb.onclick = () => {
        navLinksContainer.classList.toggle("active");
    };
}

function checkAuthState() {
    const savedUsername = localStorage.getItem('currentUser');

    if (savedUsername) {
        if (loginButton) loginButton.style.display = 'none';
        if (welcomeMessage) {
            welcomeMessage.style.display = 'flex';
            usernameDisplay.textContent = savedUsername;
        }
    } else {
        if (loginButton) loginButton.style.display = 'block';
        if (welcomeMessage) welcomeMessage.style.display = 'none';
    }
}

if (logoutButton) {
    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        alert("You have been logged out.");
        checkAuthState();
        window.location.href = 'home.html';
    });
}

document.addEventListener('DOMContentLoaded', checkAuthState);


function openRoom(roomId) {
    const data = roomsData[roomId];
    if (data) {
        document.getElementById('modal-title').innerText = data.title;
        document.getElementById('modal-image').src = data.img;
        document.getElementById('modal-size').innerHTML = `<i class="fa-solid fa-expand"></i> ${data.size}`;
        document.getElementById('modal-guests').innerHTML = `<i class="fa-solid fa-user-group"></i> ${data.guests}`;
        document.getElementById('modal-bed').innerHTML = `<i class="fa-solid fa-bed"></i> ${data.bed}`;
        document.getElementById('modal-desc').innerText = data.desc;
        document.getElementById('modal-price').innerHTML = `$${data.price} <small style="font-size:0.9rem; color:#666">/night</small>`;

        document.getElementById('check-in-date').value = '';
        document.getElementById('check-out-date').value = '';

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}


function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}


window.onclick = function (event) {
    if (event.target == modal) {
        closeModal();
    }
}


function confirmBooking() {
    const checkIn = document.getElementById('check-in-date').value;
    const checkOut = document.getElementById('check-out-date').value;
    const roomName = document.getElementById('modal-title').innerText;
    const priceText = document.getElementById('modal-price').innerText.split(' ')[0];

    if (checkIn === "" || checkOut === "") {
        alert("Please select Check-in and Check-out dates.");
        return;
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    
    if (checkInDate >= checkOutDate) {
        alert("Check-out date must be after Check-in date.");
        return;
    }

    const diffTime = Math.abs(checkOutDate - checkInDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const pricePerNight = parseInt(priceText.replace('$', ''));
    const totalPrice = diffDays * pricePerNight;
    
    const message = `You have successfully booked the <strong>${roomName}</strong> for <strong>${diffDays} nights</strong>.<br><br>
                     Total Price: <strong>$${totalPrice}</strong><br>
                     From: ${checkIn}<br>To: ${checkOut}`;

    document.getElementById('success-message').innerHTML = message;


    closeModal();
    document.getElementById('successModal').style.display = 'flex';
}


function closeSuccessModal() {
    document.getElementById('successModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}