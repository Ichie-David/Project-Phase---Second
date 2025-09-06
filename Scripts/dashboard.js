const contentArea = document.getElementById("content-area");
const links = {
  "dashboard-home": document.getElementById("link-dashboard-home"),
  courses: document.getElementById("link-courses"),
  assignments: document.getElementById("link-assignments"),
  profile: document.getElementById("link-profile"),
};
const sidebar = document.getElementById("sidebar");
const mobileMenuButton = document.getElementById("mobile-menu-button");

// Functions to fetch and display content for each section
async function fetchCourses() {
  try {
    const response = await fetch("https://fakestoreapi.com/products?limit=6");
    const products = await response.json();

    let coursesHTML = `
                    <div class="mb-8">
                        <h2 class="text-3xl font-bold mb-4">Available Courses</h2>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                `;
    products.forEach((product) => {
      coursesHTML += `
                        <div class="bg-white p-6 rounded-lg shadow-md">
                            <img src="${product.image}" alt="${product.title}" class="w-full h-48 object-cover rounded-md mb-4">
                            <h3 class="text-xl font-semibold mb-2">${product.title}</h3>
                            <p class="text-gray-600 text-sm mb-4 line-clamp-3">${product.description}</p>
                            <p class="text-lg font-bold text-indigo-600">$${product.price}</p>
                        </div>
                    `;
    });
    coursesHTML += `</div></div>`;
    contentArea.innerHTML = coursesHTML;
  } catch (error) {
    contentArea.innerHTML =
      '<div class="text-center text-red-500">Failed to load courses. Please try again later.</div>';
    console.error("Error fetching courses:", error);
  }
}

async function fetchAssignments() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=10"
    );
    const todos = await response.json();

    let assignmentsHTML = `
                    <div class="mb-8">
                        <h2 class="text-3xl font-bold mb-4">My Assignments</h2>
                        <ul class="bg-white rounded-lg shadow-md divide-y divide-gray-200">
                `;
    todos.forEach((todo) => {
      const statusClass = todo.completed ? "text-green-500" : "text-yellow-500";
      const statusText = todo.completed ? "Completed" : "Pending";
      const icon = todo.completed
        ? `<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>`
        : `<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v4a1 1 0 001 1h6a1 1 0 001-1V7m-4 5h-2M9 21h6a2 2 0 002-2v-3a2 2 0 00-2-2H9a2 2 0 00-2 2v3a2 2 0 002 2zM12 4v3m0 3a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>`;

      assignmentsHTML += `
                        <li class="p-4 flex items-center justify-between">
                            <span class="text-gray-800">${todo.title}</span>
                            <div class="flex items-center space-x-2 ${statusClass}">
                                ${icon}
                                <span>${statusText}</span>
                            </div>
                        </li>
                    `;
    });
    assignmentsHTML += `</ul></div>`;
    contentArea.innerHTML = assignmentsHTML;
  } catch (error) {
    contentArea.innerHTML =
      '<div class="text-center text-red-500">Failed to load assignments. Please try again later.</div>';
    console.error("Error fetching assignments:", error);
  }
}

async function fetchProfile() {
  try {
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();
    const user = data.results[0];

    const profileHTML = `
                    <div class="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg text-center">
                        <h2 class="text-3xl font-bold mb-6">My Profile</h2>
                        <img src="${user.picture.large}" alt="User Avatar" class="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-indigo-600">
                        <h3 class="text-2xl font-semibold">${user.name.first} ${user.name.last}</h3>
                        <p class="text-gray-600">${user.email}</p>
                        <div class="mt-4 text-gray-700">
                            <p><strong>Location:</strong> ${user.location.city}, ${user.location.country}</p>
                            <p><strong>Phone:</strong> ${user.phone}</p>
                        </div>
                        <button class="mt-6 px-6 py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition duration-300">Edit Profile</button>
                    </div>
                `;
    contentArea.innerHTML = profileHTML;
  } catch (error) {
    contentArea.innerHTML =
      '<div class="text-center text-red-500">Failed to load profile data. Please try again later.</div>';
    console.error("Error fetching profile:", error);
  }
}

async function showHomeDashboard() {
  try {
    const coursesResponse = await fetch("https://fakestoreapi.com/products");
    const coursesData = await coursesResponse.json();
    const totalCourses = coursesData.length;

    const assignmentsResponse = await fetch(
      "https://jsonplaceholder.typicode.com/todos"
    );
    const assignmentsData = await assignmentsResponse.json();
    const pendingAssignments = assignmentsData.filter(
      (todo) => !todo.completed
    ).length;

    const homeHTML = `
                <div class="text-center py-20">
                    <h2 class="text-4xl font-bold mb-4">Welcome to Your Dashboard!</h2>
                    <p class="text-lg text-gray-600"> Use the sidebar to navigate to your courses, assignments, and profile.</p>
                </div>
                <div class="mb-8">
                    <h2 class="text-3xl font-bold mb-4">Your Overview</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div class="bg-white p-6 rounded-lg shadow-md">
                        <div class="flex items-center space-x-4">
                            <div class="p-3 bg-indigo-100 rounded-full text-indigo-600">
                                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v4.444a1.75 1.75 0 01-1.75 1.75h-2.5a1.75 1.75 0 01-1.75-1.75V6.253M12 6.253V4.5a1.5 1.5 0 00-1.5-1.5h-5a1.5 1.5 0 00-1.5 1.5v15a1.5 1.5 0 001.5 1.5h11a1.5 1.5 0 001.5-1.5v-13a1.5 1.5 0 00-1.5-1.5H12zM12 6.253h6.5a1.5 1.5 0 011.5 1.5v13.0a1.5 1.5 0 01-1.5 1.5h-5a1.5 1.5 0 01-1.5-1.5V6.253zM12 6.253h-6.5" /></svg>
                            </div>
                            <div>
                                <p class="text-sm font-medium text-gray-500">Enrolled Courses</p>
                                <p class="text-2xl font-semibold text-gray-900">${totalCourses}</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white p-6 rounded-lg shadow-md">
                        <div class="flex items-center space-x-4">
                            <div class="p-3 bg-yellow-100 rounded-full text-yellow-600">
                                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M18 14h.01" /></svg>
                            </div>
                            <div>
                                <p class="text-sm font-medium text-gray-500">Pending Assignments</p>
                                <p class="text-2xl font-semibold text-gray-900">${pendingAssignments}</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-white p-6 rounded-lg shadow-md">
                        <div class="flex items-center space-x-4">
                            <div class="p-3 bg-green-100 rounded-full text-green-600">
                                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.955a11.955 11.955 0 01-8.618 3.029m-2.344 1.258A9.98 9.98 0 003 12a9.98 9.98 0 001.038 4.965m16.924-4.965A9.98 9.98 0 0021 12a9.98 9.98 0 00-1.038-4.965m-2.344-1.258A11.955 11.955 0 0112 2.955z" /></svg>
                            </div>
                            <div>
                                <p class="text-sm font-medium text-gray-500">Overall Progress</p>
                                <p class="text-2xl font-semibold text-gray-900">75%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    contentArea.innerHTML = homeHTML;
  } catch (error) {
    contentArea.innerHTML =
      '<div class="text-center text-red-500">Failed to load dashboard data. Please try again later.</div>';
    console.error("Error fetching dashboard data:", error);
  }
}

// Event listener for mobile menu button
mobileMenuButton.addEventListener("click", () => {
  sidebar.classList.toggle("-translate-x-full");
});

// Event listener for sidebar navigation
Object.values(links).forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const page = link.id.split("-")[1];
    if (page === "dashboard") {
      showHomeDashboard();
    } else if (page === "courses") {
      fetchCourses();
    } else if (page === "assignments") {
      fetchAssignments();
    } else if (page === "profile") {
      fetchProfile();
    }

    // Close the sidebar after a link is clicked on mobile
    sidebar.classList.add("-translate-x-full");
  });
});

// Load home dashboard on initial page load
document.addEventListener("DOMContentLoaded", showHomeDashboard);
