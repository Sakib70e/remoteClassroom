// DOM Elements for Navigation
const homePage = document.getElementById('homePage');
const loginPage = document.getElementById('loginPage');
const registerPage = document.getElementById('registerPage');
const studentDashboardPage = document.getElementById('studentDashboardPage');
const teacherDashboardPage = document.getElementById('teacherDashboardPage');
const profilePage = document.getElementById('profilePage');
const libraryPage = document.getElementById('libraryPage');
const recordedLecturesPage = document.getElementById('recordedLecturesPage');

// Navbar elements
const homeLink = document.getElementById('homeLink');
const recordedLecturesLink = document.getElementById('recordedLecturesLink');
const libraryLink = document.getElementById('libraryLink');
const profileBtn = document.getElementById('profileBtn');
const profileDropdown = document.getElementById('profileDropdown');
const loginNavBtn = document.getElementById('loginNavBtn');
const registerNavBtn = document.getElementById('registerNavBtn');
const myProfileBtn = document.getElementById('myProfileBtn');
const logoutNavBtn = document.getElementById('logoutNavBtn');

// Home page buttons
const loginHeroBtn = document.getElementById('loginHeroBtn');
const registerHeroBtn = document.getElementById('registerHeroBtn');

// Login page elements
const backToHomeLogin = document.getElementById('backToHomeLogin');
const loginSubmitBtn = document.getElementById('loginSubmitBtn');
const goToRegister = document.getElementById('goToRegister');

// Register page elements
const backToHomeRegister = document.getElementById('backToHomeRegister');
const studentRole = document.getElementById('studentRole');
const teacherRole = document.getElementById('teacherRole');
const registerForm = document.getElementById('registerForm');
const cancelRegister = document.getElementById('cancelRegister');

// Student Dashboard elements
const offlineToggle = document.getElementById('offlineToggle');
const refreshLectures = document.getElementById('refreshLectures');
const joinLiveBtn = document.getElementById('joinLiveBtn');
const liveClassContainer = document.getElementById('liveClassContainer');
const leaveBtn = document.getElementById('leaveBtn');
const micBtn = document.getElementById('micBtn');
const cameraBtn = document.getElementById('cameraBtn');
const screenBtn = document.getElementById('screenBtn');
const modeIndicator = document.getElementById('modeIndicator');
const qualityIndicator = document.getElementById('qualityIndicator');
const connectionStatus = document.getElementById('connectionStatus');
const mainVideo = document.getElementById('mainVideo');
const peerGrid = document.getElementById('peerGrid');
const audioPlayer = document.getElementById('audioPlayer');
const studentLecturesContainer = document.getElementById('studentLecturesContainer');
const studentExamsContainer = document.getElementById('studentExamsContainer');
const studentResultsContainer = document.getElementById('studentResultsContainer');
const studentDownloadsContainer = document.getElementById('studentDownloadsContainer');
const refreshExams = document.getElementById('refreshExams');
const refreshResults = document.getElementById('refreshResults');

// Teacher Dashboard elements
const teacherOfflineToggle = document.getElementById('teacherOfflineToggle');
const hostMeetingBtn = document.getElementById('hostMeetingBtn');
const teacherLiveClassContainer = document.getElementById('teacherLiveClassContainer');
const endClassBtn = document.getElementById('endClassBtn');
const teacherModeIndicator = document.getElementById('teacherModeIndicator');
const teacherQualityIndicator = document.getElementById('teacherQualityIndicator');
const teacherConnectionStatus = document.getElementById('teacherConnectionStatus');
const teacherMainVideo = document.getElementById('teacherMainVideo');
const teacherPeerGrid = document.getElementById('teacherPeerGrid');
const teacherAudioPlayer = document.getElementById('teacherAudioPlayer');
const teacherMicBtn = document.getElementById('teacherMicBtn');
const teacherCameraBtn = document.getElementById('teacherCameraBtn');
const teacherScreenBtn = document.getElementById('teacherScreenBtn');
const teacherLeaveBtn = document.getElementById('teacherLeaveBtn');
const muteAllBtn = document.getElementById('muteAllBtn');
const recordClassBtn = document.getElementById('recordClassBtn');
const shareMaterialsBtn = document.getElementById('shareMaterialsBtn');
const uploadNotesBtn = document.getElementById('uploadNotesBtn');
const createExamBtn = document.getElementById('createExamBtn');
const viewResultsBtn = document.getElementById('viewResultsBtn');
const scheduleClassBtn = document.getElementById('scheduleClassBtn');
const libraryUploadBtn = document.getElementById('libraryUploadBtn');

// Profile page elements
const profilePic = document.getElementById('profilePic');
const profileName = document.getElementById('profileName');
const profileRole = document.getElementById('profileRole');
const profileCollege = document.getElementById('profileCollege');
const profileStream = document.getElementById('profileStream');
const profileBranch = document.getElementById('profileBranch');
const profileYear = document.getElementById('profileYear');
const profileEmail = document.getElementById('profileEmail');
const editProfileBtn = document.getElementById('editProfileBtn');
const saveProfileBtn = document.getElementById('saveProfileBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

// Library page elements
const libraryContainer = document.getElementById('libraryContainer');

// Recorded Lectures page elements
const refreshRecordedLectures = document.getElementById('refreshRecordedLectures');
const recordedLecturesContainer = document.getElementById('recordedLecturesContainer');

// Toast element
const toast = document.getElementById('toast');

// Mock Data
let currentUser = null;
let selectedRole = 'student';
let isOnline = true;
let isMicOn = true;
let isCameraOn = true;
let isScreenSharing = false;
let isInVideoMode = true;
let networkQuality = 100;
let networkCheckInterval = null;
let peerUpdateInterval = null;
let qualityCheckInterval = null;

// Mock Data Collections
const mockLectures = [
    {
        id: 1,
        title: "Introduction to Computer Science",
        faculty: "Dr. Meena Patel",
        scheduledAt: "2024-06-15T10:00:00",
        roomCode: "CS101",
        description: "Fundamentals of computing and programming concepts"
    },
    {
        id: 2,
        title: "Mathematics for Engineers",
        faculty: "Prof. Amit Singh",
        scheduledAt: "2024-06-16T14:00:00",
        roomCode: "MATH202",
        description: "Calculus and linear algebra applications"
    },
    {
        id: 3,
        title: "Environmental Science",
        faculty: "Dr. Priya Sharma",
        scheduledAt: "2024-06-17T11:00:00",
        roomCode: "ENV303",
        description: "Sustainable development and conservation"
    }
];

const mockDownloads = [
    {
        id: 1,
        title: "Computer Science Lecture 1",
        faculty: "Dr. Meena Patel",
        size: "12.5 MB",
        duration: "45:30",
        downloadUrl: "#",
        date: "2024-06-10"
    },
    {
        id: 2,
        title: "Mathematics Lecture 5",
        faculty: "Prof. Amit Singh",
        size: "8.2 MB",
        duration: "32:15",
        downloadUrl: "#",
        date: "2024-06-08"
    },
    {
        id: 3,
        title: "Environmental Science Lecture 3",
        faculty: "Dr. Priya Sharma",
        size: "15.8 MB",
        duration: "52:45",
        downloadUrl: "#",
        date: "2024-06-05"
    }
];

const mockLibraryItems = [
    {
        id: 1,
        title: "Introduction to Programming",
        subject: "Computer Science",
        faculty: "Dr. Meena Patel",
        uploadDate: "2024-06-05",
        fileType: "PDF",
        fileSize: "2.3 MB",
        downloadUrl: "#"
    },
    {
        id: 2,
        title: "Calculus Formulas",
        subject: "Mathematics",
        faculty: "Prof. Amit Singh",
        uploadDate: "2024-06-03",
        fileType: "PDF",
        fileSize: "1.8 MB",
        downloadUrl: "#"
    },
    {
        id: 3,
        title: "Environmental Conservation",
        subject: "Environmental Science",
        faculty: "Dr. Priya Sharma",
        uploadDate: "2024-06-01",
        fileType: "PPT",
        fileSize: "5.2 MB",
        downloadUrl: "#"
    },
    {
        id: 4,
        title: "Data Structures Notes",
        subject: "Computer Science",
        faculty: "Dr. Meena Patel",
        uploadDate: "2024-05-28",
        fileType: "PDF",
        fileSize: "3.1 MB",
        downloadUrl: "#"
    }
];

const mockExams = [
    {
        id: 1,
        title: "Midterm Exam - Computer Science",
        subject: "Computer Science",
        date: "2024-06-20",
        time: "10:00 AM - 12:00 PM",
        duration: "2 hours",
        totalMarks: 100,
        status: "upcoming"
    },
    {
        id: 2,
        title: "Quiz - Mathematics",
        subject: "Mathematics",
        date: "2024-06-18",
        time: "2:00 PM - 2:30 PM",
        duration: "30 minutes",
        totalMarks: 20,
        status: "upcoming"
    },
    {
        id: 3,
        title: "Assignment - Environmental Science",
        subject: "Environmental Science",
        date: "2024-06-25",
        time: "All Day",
        duration: "24 hours",
        totalMarks: 50,
        status: "upcoming"
    }
];

const mockResults = [
    {
        id: 1,
        exam: "Quiz 1 - Computer Science",
        subject: "Computer Science",
        date: "2024-05-15",
        marksObtained: 85,
        totalMarks: 100,
        percentage: 85,
        grade: "A"
    },
    {
        id: 2,
        exam: "Midterm - Mathematics",
        subject: "Mathematics",
        date: "2024-04-20",
        marksObtained: 72,
        totalMarks: 100,
        percentage: 72,
        grade: "B"
    },
    {
        id: 3,
        exam: "Assignment 1 - Environmental Science",
        subject: "Environmental Science",
        date: "2024-05-05",
        marksObtained: 45,
        totalMarks: 50,
        percentage: 90,
        grade: "A"
    }
];

const mockRecordedLectures = [
    {
        id: 1,
        title: "Introduction to Programming - Part 1",
        faculty: "Dr. Meena Patel",
        subject: "Computer Science",
        date: "2024-06-10",
        duration: "45:30",
        views: 125,
        thumbnail: "CS1"
    },
    {
        id: 2,
        title: "Calculus Basics - Lecture 5",
        faculty: "Prof. Amit Singh",
        subject: "Mathematics",
        date: "2024-06-08",
        duration: "52:15",
        views: 89,
        thumbnail: "MATH2"
    },
    {
        id: 3,
        title: "Environmental Conservation - Part 3",
        faculty: "Dr. Priya Sharma",
        subject: "Environmental Science",
        date: "2024-06-05",
        duration: "38:45",
        views: 67,
        thumbnail: "ENV3"
    },
    {
        id: 4,
        title: "Data Structures - Linked Lists",
        faculty: "Dr. Meena Patel",
        subject: "Computer Science",
        date: "2024-06-03",
        duration: "58:20",
        views: 156,
        thumbnail: "CS2"
    }
];

const mockPeers = [
    { name: "Dr. Meena Patel", role: "faculty" },
    { name: "Amit Sharma", role: "student" },
    { name: "Priya Singh", role: "student" },
    { name: "Rohan Kumar", role: "student" },
    { name: "Sneha Gupta", role: "student" }
];

// Utility Functions
function showToast(message, type = 'info') {
    toast.textContent = message;
    toast.className = `toast toast-${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

function formatDateOnly(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    }).format(date);
}

// Navigation Functions
function showPage(page) {
    // Hide all pages
    homePage.classList.add('hidden');
    loginPage.classList.add('hidden');
    registerPage.classList.add('hidden');
    studentDashboardPage.classList.add('hidden');
    teacherDashboardPage.classList.add('hidden');
    profilePage.classList.add('hidden');
    libraryPage.classList.add('hidden');
    recordedLecturesPage.classList.add('hidden');
    
    // Show selected page
    page.classList.remove('hidden');
    
    // Update navbar based on user state and role
    updateNavbar();
    
    // Show/hide teacher-specific buttons
    if (currentUser && currentUser.role === 'teacher') {
        libraryUploadBtn.style.display = 'block';
    } else {
        libraryUploadBtn.style.display = 'none';
    }
}

function updateNavbar() {
    if (currentUser) {
        // User is logged in
        profileBtn.innerHTML = `<span>${currentUser.name}</span> <span>▼</span>`;
        loginNavBtn.classList.add('hidden');
        registerNavBtn.classList.add('hidden');
        myProfileBtn.classList.remove('hidden');
        logoutNavBtn.classList.remove('hidden');
        
        // Update nav links based on role
        if (currentUser.role === 'teacher') {
            // Remove exam link for teachers
            const examLink = document.querySelector('[href="#exam"]');
            if (examLink) examLink.remove();
        }
    } else {
        // User is not logged in
        profileBtn.innerHTML = `<span>Guest</span> <span>▼</span>`;
        loginNavBtn.classList.remove('hidden');
        registerNavBtn.classList.remove('hidden');
        myProfileBtn.classList.add('hidden');
        logoutNavBtn.classList.add('hidden');
    }
}

// Network Quality Simulation
function simulateNetworkQuality() {
    if (!isOnline) {
        return 20 + Math.random() * 10; // Very poor when offline
    }
    
    // Randomly fluctuate network quality
    const fluctuation = (Math.random() - 0.5) * 20;
    networkQuality = Math.max(10, Math.min(100, networkQuality + fluctuation));
    
    return networkQuality;
}

function checkAndAdaptQuality() {
    const currentQuality = simulateNetworkQuality();
    
    // Auto-switch to audio-only mode if network is poor
    if (currentQuality < 40 && isInVideoMode) {
        switchToAudioOnly();
    } 
    // Auto-switch back to video mode if network improves
    else if (currentQuality > 70 && !isInVideoMode && isOnline) {
        switchToVideoMode();
    }
    
    // Update connection status indicators
    if (currentQuality > 70) {
        connectionStatus.textContent = "Excellent";
        qualityIndicator.className = "quality-indicator quality-high";
        
        teacherConnectionStatus.textContent = "Excellent";
        teacherQualityIndicator.className = "quality-indicator quality-high";
    } else if (currentQuality > 40) {
        connectionStatus.textContent = "Fair";
        qualityIndicator.className = "quality-indicator quality-medium";
        
        teacherConnectionStatus.textContent = "Fair";
        teacherQualityIndicator.className = "quality-indicator quality-medium";
    } else {
        connectionStatus.textContent = "Poor";
        qualityIndicator.className = "quality-indicator quality-low";
        
        teacherConnectionStatus.textContent = "Poor";
        teacherQualityIndicator.className = "quality-indicator quality-low";
    }
}

function switchToAudioOnly() {
    if (!isInVideoMode) return;
    
    isInVideoMode = false;
    modeIndicator.textContent = "Audio Only Mode";
    modeIndicator.className = "mode-indicator audio-only-mode";
    teacherModeIndicator.textContent = "Audio Only Mode";
    teacherModeIndicator.className = "mode-indicator audio-only-mode";
    
    // Hide video elements
    mainVideo.textContent = "Audio Only Mode - Video Disabled to Save Bandwidth";
    mainVideo.style.background = "linear-gradient(45deg, #dc2626, #991b1b)";
    teacherMainVideo.textContent = "Audio Only Mode - Video Disabled to Save Bandwidth";
    teacherMainVideo.style.background = "linear-gradient(45deg, #dc2626, #991b1b)";
    
    // Hide peer grid
    peerGrid.style.display = "none";
    teacherPeerGrid.style.display = "none";
    
    // Show audio player
    audioPlayer.style.display = "block";
    teacherAudioPlayer.style.display = "block";
    
    // Turn off camera to save bandwidth
    if (isCameraOn) {
        toggleCamera();
        toggleTeacherCamera();
    }
    
    showToast("Network quality is poor. Switched to Audio Only Mode to save bandwidth.", "warning");
}

function switchToVideoMode() {
    if (isInVideoMode) return;
    
    isInVideoMode = true;
    modeIndicator.textContent = "Video Mode";
    modeIndicator.className = "mode-indicator";
    teacherModeIndicator.textContent = "Video Mode";
    teacherModeIndicator.className = "mode-indicator";
    
    // Show video elements
    mainVideo.textContent = "Your Video Feed";
    mainVideo.style.background = "linear-gradient(45deg, #334155, #1e293b)";
    teacherMainVideo.textContent = "Your Video Feed (Host)";
    teacherMainVideo.style.background = "linear-gradient(45deg, #334155, #1e293b)";
    
    // Show peer grid
    peerGrid.style.display = "flex";
    teacherPeerGrid.style.display = "flex";
    
    // Hide audio player
    audioPlayer.style.display = "none";
    teacherAudioPlayer.style.display = "none";
    
    showToast("Network quality has improved. Switched back to Video Mode.", "success");
}

function toggleCamera() {
    isCameraOn = !isCameraOn;
    if (isCameraOn) {
        cameraBtn.innerHTML = "📹 Camera ON";
        mainVideo.textContent = "Your Video Feed";
        mainVideo.style.background = "linear-gradient(45deg, #334155, #1e293b)";
        
        if (!isInVideoMode) {
            showToast("Camera turned on, but you're in Audio Only Mode due to poor network", "info");
        }
    } else {
        cameraBtn.innerHTML = "⛔ Camera OFF";
        mainVideo.textContent = "Camera Disabled";
        mainVideo.style.background = "linear-gradient(45deg, #6b7280, #374151)";
    }
}

function toggleTeacherCamera() {
    isCameraOn = !isCameraOn;
    if (isCameraOn) {
        teacherCameraBtn.innerHTML = "📹 Camera ON";
        teacherMainVideo.textContent = "Your Video Feed (Host)";
        teacherMainVideo.style.background = "linear-gradient(45deg, #334155, #1e293b)";
        
        if (!isInVideoMode) {
            showToast("Camera turned on, but you're in Audio Only Mode due to poor network", "info");
        }
    } else {
        teacherCameraBtn.innerHTML = "⛔ Camera OFF";
        teacherMainVideo.textContent = "Camera Disabled";
        teacherMainVideo.style.background = "linear-gradient(45deg, #6b7280, #374151)";
    }
}

function updatePeerGrid() {
    // Update for student view
    peerGrid.innerHTML = '';
    
    // Update for teacher view
    teacherPeerGrid.innerHTML = '';
    
    if (!isInVideoMode) return;
    
    // Add faculty peer for students
    if (currentUser && currentUser.role === 'student') {
        const facultyPeer = document.createElement('div');
        facultyPeer.className = 'peer-item';
        facultyPeer.innerHTML = `
            <div class="video-placeholder" style="height: 120px; font-size: 0.9rem;">
                Dr. Meena Patel (Faculty)
            </div>
            <div class="peer-name">Dr. Meena Patel</div>
        `;
        peerGrid.appendChild(facultyPeer);
    }
    
    // Add random number of student peers (1-4)
    const numPeers = Math.floor(Math.random() * 4) + 1;
    for (let i = 0; i < numPeers; i++) {
        const peer = mockPeers[i + 1]; // Skip faculty
        if (!peer) break;
        
        // For student view
        if (currentUser && currentUser.role === 'student') {
            const peerElement = document.createElement('div');
            peerElement.className = 'peer-item';
            peerElement.innerHTML = `
                <div class="video-placeholder" style="height: 120px; font-size: 0.9rem;">
                    ${peer.name}
                </div>
                <div class="peer-name">${peer.name}</div>
            `;
            peerGrid.appendChild(peerElement);
        }
        
        // For teacher view
        if (currentUser && currentUser.role === 'teacher') {
            const peerElement = document.createElement('div');
            peerElement.className = 'peer-item';
            peerElement.innerHTML = `
                <div class="video-placeholder" style="height: 120px; font-size: 0.9rem;">
                    ${peer.name}
                </div>
                <div class="peer-name">${peer.name}</div>
            `;
            teacherPeerGrid.appendChild(peerElement);
        }
    }
    
    // Add teacher as host in teacher view
    if (currentUser && currentUser.role === 'teacher') {
        const hostPeer = document.createElement('div');
        hostPeer.className = 'peer-item';
        hostPeer.innerHTML = `
            <div class="video-placeholder" style="height: 120px; font-size: 0.9rem; background: linear-gradient(45deg, #7c3aed, #5b21b6);">
                YOU (Host)
            </div>
            <div class="peer-name">You (Host)</div>
        `;
        teacherPeerGrid.appendChild(hostPeer);
    }
}

// Render Functions
function renderLectures(container) {
    if (!isOnline) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--warning);">
                <h3>⚠️ Offline Mode</h3>
                <p>You can view cached lecture information but cannot join live classes.</p>
            </div>
        `;
        return;
    }

    let html = '';
    mockLectures.forEach(lecture => {
        const formattedDate = formatDate(lecture.scheduledAt);
        html += `
            <div class="lecture-item">
                <div class="lecture-header">
                    <h3 class="lecture-title">${lecture.title}</h3>
                    <span class="btn btn-secondary">Room: ${lecture.roomCode}</span>
                </div>
                <div class="lecture-info">
                    <div class="lecture-detail">👨‍🏫 ${lecture.faculty}</div>
                    <div class="lecture-detail">📅 ${formattedDate}</div>
                </div>
                <p>${lecture.description}</p>
                <div class="lecture-actions">
                    <button class="btn btn-primary" onclick="joinLecture(${lecture.id})">Join Class</button>
                    <button class="btn btn-secondary" onclick="viewMaterials(${lecture.id})">View Materials</button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderDownloads(container) {
    let html = '';
    mockDownloads.forEach(download => {
        html += `
            <div class="download-item">
                <div class="download-info">
                    <div class="download-title">${download.title}</div>
                    <div class="download-size">👨‍🏫 ${download.faculty} • 📅 ${download.date} • ⏱️ ${download.duration} • 💾 ${download.size}</div>
                </div>
                <button class="btn btn-success" onclick="downloadLecture(${download.id})">Download</button>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderLibrary() {
    let html = '';
    mockLibraryItems.forEach(item => {
        html += `
            <div class="library-item">
                <h4>${item.title}</h4>
                <div class="library-meta">
                    <span>${item.subject}</span>
                    <span>${item.fileType}</span>
                </div>
                <p>👨‍🏫 ${item.faculty}</p>
                <p>📅 ${formatDateOnly(item.uploadDate)} • 💾 ${item.fileSize}</p>
                <button class="btn btn-primary" onclick="downloadResource(${item.id})">Download</button>
            </div>
        `;
    });
    libraryContainer.innerHTML = html;
}

function renderExams() {
    let html = '';
    mockExams.forEach(exam => {
        const examDate = formatDateOnly(exam.date);
        html += `
            <div class="exam-item">
                <div class="exam-header">
                    <h3 class="exam-title">${exam.title}</h3>
                    <span class="btn btn-${exam.status === 'upcoming' ? 'warning' : 'success'}">${exam.status === 'upcoming' ? 'Upcoming' : 'Completed'}</span>
                </div>
                <div class="exam-info">
                    <div class="lecture-detail">📚 ${exam.subject}</div>
                    <div class="lecture-detail">📅 ${examDate}</div>
                    <div class="lecture-detail">⏰ ${exam.time}</div>
                    <div class="lecture-detail">⏱️ ${exam.duration}</div>
                    <div class="lecture-detail">💯 ${exam.totalMarks} Marks</div>
                </div>
                <div class="exam-actions">
                    ${exam.status === 'upcoming' ? 
                        `<button class="btn btn-primary" onclick="startExam(${exam.id})">Start Exam</button>` : 
                        `<button class="btn btn-secondary" onclick="viewResults(${exam.id})">View Results</button>`}
                    <button class="btn btn-secondary">View Syllabus</button>
                </div>
            </div>
        `;
    });
    studentExamsContainer.innerHTML = html;
}

function renderResults() {
    let html = `
        <table class="results-table">
            <thead>
                <tr>
                    <th>Exam</th>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Marks</th>
                    <th>Grade</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    mockResults.forEach(result => {
        html += `
            <tr>
                <td>${result.exam}</td>
                <td>${result.subject}</td>
                <td>${formatDateOnly(result.date)}</td>
                <td>${result.marksObtained}/${result.totalMarks} (${result.percentage}%)</td>
                <td><span class="grade grade-${result.grade}">${result.grade}</span></td>
                <td><button class="btn btn-secondary" onclick="viewDetailedResult(${result.id})">Details</button></td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
        <div style="text-align: center; margin-top: 20px;">
            <h4>Overall Performance: 82.3%</h4>
            <p style="color: var(--success); font-weight: 600;">Good job! Keep up the good work.</p>
        </div>
    `;
    
    studentResultsContainer.innerHTML = html;
}

function renderRecordedLectures() {
    let html = '';
    mockRecordedLectures.forEach(lecture => {
        html += `
            <div class="recorded-lecture-item">
                <div class="lecture-thumbnail" style="background: linear-gradient(45deg, #3b82f6, #1d4ed8);">
                    ${lecture.thumbnail}
                </div>
                <div class="lecture-details">
                    <h4>${lecture.title}</h4>
                    <p>👨‍🏫 ${lecture.faculty} • 📚 ${lecture.subject}</p>
                    <div class="lecture-meta">
                        <span>📅 ${formatDateOnly(lecture.date)}</span>
                        <span>⏱️ ${lecture.duration}</span>
                        <span>👁️ ${lecture.views} views</span>
                    </div>
                    <div style="margin-top: 15px;">
                        <button class="btn btn-primary" onclick="playRecordedLecture(${lecture.id})">Play</button>
                        <button class="btn btn-secondary" onclick="downloadRecordedLecture(${lecture.id})">Download</button>
                    </div>
                </div>
            </div>
        `;
    });
    recordedLecturesContainer.innerHTML = html;
}

function updateProfileDisplay() {
    if (!currentUser) return;
    
    profileName.textContent = currentUser.name;
    profileRole.textContent = currentUser.role === 'student' ? 'Student' : 'Teacher';
    profileCollege.textContent = currentUser.college;
    profileStream.textContent = currentUser.stream;
    profileBranch.textContent = currentUser.branch;
    profileYear.textContent = currentUser.year === '1' ? 'First Year' : 
                             currentUser.year === '2' ? 'Second Year' : 
                             currentUser.year === '3' ? 'Third Year' : 'Fourth Year';
    profileEmail.textContent = currentUser.email;
    
    // Set profile picture initial
    profilePic.textContent = currentUser.name.charAt(0).toUpperCase();
}

// Event Handlers
function initRoleSelection() {
    studentRole.addEventListener('click', function() {
        selectedRole = 'student';
        studentRole.classList.add('selected');
        teacherRole.classList.remove('selected');
        showToast('Selected Student role', 'info');
    });
    
    teacherRole.addEventListener('click', function() {
        selectedRole = 'teacher';
        teacherRole.classList.add('selected');
        studentRole.classList.remove('selected');
        showToast('Selected Teacher role', 'info');
    });
    
    // Default selection
    studentRole.classList.add('selected');
}

function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showToast('Please enter email and password', 'error');
        return;
    }

    // Simulate API call
    setTimeout(() => {
        // Create mock user data
        currentUser = {
            name: "Rajesh Kumar",
            email: email,
            role: "student",
            college: "Rural College of Engineering",
            stream: "Science",
            branch: "Computer Science",
            year: "2",
            token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake-token-for-demo"
        };
        
        showToast('Login successful!', 'success');
        
        // Show appropriate dashboard based on role
        if (currentUser.role === 'teacher') {
            showPage(teacherDashboardPage);
            loadTeacherDashboardData();
        } else {
            showPage(studentDashboardPage);
            loadStudentDashboardData();
        }
    }, 1500);
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const college = document.getElementById('registerCollege').value;
    const stream = document.getElementById('registerStream').value;
    const branch = document.getElementById('registerBranch').value;
    const year = document.getElementById('registerYear').value;
    
    if (!name || !email || !password || !college || !stream || !branch || !year) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    // Simulate API call
    setTimeout(() => {
        currentUser = {
            name: name,
            email: email,
            role: selectedRole,
            college: college,
            stream: stream,
            branch: branch,
            year: year,
            token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake-token-for-demo"
        };
        
        showToast('Registration successful! Welcome to Remote Classroom.', 'success');
        
        // Show appropriate dashboard based on role
        if (currentUser.role === 'teacher') {
            showPage(teacherDashboardPage);
            loadTeacherDashboardData();
        } else {
            showPage(studentDashboardPage);
            loadStudentDashboardData();
        }
    }, 2000);
}

function handleLogout() {
    currentUser = null;
    
    // Clear intervals
    if (networkCheckInterval) clearInterval(networkCheckInterval);
    if (peerUpdateInterval) clearInterval(peerUpdateInterval);
    if (qualityCheckInterval) clearInterval(qualityCheckInterval);
    
    // Reset live class state
    liveClassContainer.classList.add('hidden');
    teacherLiveClassContainer.style.display = 'none';
    isInVideoMode = true;
    isCameraOn = true;
    isMicOn = true;
    networkQuality = 100;
    
    showToast('Logged out successfully', 'info');
    showPage(homePage);
}

function loadStudentDashboardData() {
    // Update profile display
    updateProfileDisplay();
    
    // Load lectures
    studentLecturesContainer.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading lectures...</p>
        </div>
    `;
    
    setTimeout(() => {
        renderLectures(studentLecturesContainer);
    }, 1500);
    
    // Load downloads
    studentDownloadsContainer.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading downloadable content...</p>
        </div>
    `;
    
    setTimeout(() => {
        renderDownloads(studentDownloadsContainer);
    }, 1000);
    
    // Load exams
    studentExamsContainer.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading exams...</p>
        </div>
    `;
    
    setTimeout(() => {
        renderExams();
    }, 1200);
    
    // Load results
    studentResultsContainer.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading results...</p>
        </div>
    `;
    
    setTimeout(() => {
        renderResults();
    }, 1300);
}

function loadTeacherDashboardData() {
    // Update profile display
    updateProfileDisplay();
}

function joinLiveClass() {
    if (!isOnline) {
        showToast('Cannot join live class in offline mode', 'error');
        return;
    }
    
    liveClassContainer.classList.remove('hidden');
    
    // Reset to video mode initially
    isInVideoMode = true;
    modeIndicator.textContent = "Video Mode";
    modeIndicator.className = "mode-indicator";
    audioPlayer.style.display = "none";
    peerGrid.style.display = "flex";
    mainVideo.textContent = "Your Video Feed";
    mainVideo.style.background = "linear-gradient(45deg, #334155, #1e293b)";
    
    // Start network quality monitoring
    if (qualityCheckInterval) clearInterval(qualityCheckInterval);
    qualityCheckInterval = setInterval(checkAndAdaptQuality, 3000);
    
    // Start peer grid updates
    if (peerUpdateInterval) clearInterval(peerUpdateInterval);
    peerUpdateInterval = setInterval(updatePeerGrid, 5000);
    updatePeerGrid();
    
    // Initial quality check
    checkAndAdaptQuality();
    
    showToast('Joined live class successfully!', 'success');
}

function hostLiveClass() {
    if (!isOnline) {
        showToast('Cannot host live class in offline mode', 'error');
        return;
    }
    
    teacherLiveClassContainer.style.display = 'block';
    
    // Reset to video mode initially
    isInVideoMode = true;
    teacherModeIndicator.textContent = "Video Mode";
    teacherModeIndicator.className = "mode-indicator";
    teacherAudioPlayer.style.display = "none";
    teacherPeerGrid.style.display = "flex";
    teacherMainVideo.textContent = "Your Video Feed (Host)";
    teacherMainVideo.style.background = "linear-gradient(45deg, #334155, #1e293b)";
    
    // Start network quality monitoring
    if (qualityCheckInterval) clearInterval(qualityCheckInterval);
    qualityCheckInterval = setInterval(checkAndAdaptQuality, 3000);
    
    // Start peer grid updates
    if (peerUpdateInterval) clearInterval(peerUpdateInterval);
    peerUpdateInterval = setInterval(updatePeerGrid, 5000);
    updatePeerGrid();
    
    // Initial quality check
    checkAndAdaptQuality();
    
    showToast('Live class started successfully! Waiting for students to join...', 'success');
}

function leaveLiveClass() {
    liveClassContainer.classList.add('hidden');
    
    // Clear intervals
    if (peerUpdateInterval) clearInterval(peerUpdateInterval);
    if (qualityCheckInterval) clearInterval(qualityCheckInterval);
    
    // Reset states
    isCameraOn = true;
    isMicOn = true;
    cameraBtn.innerHTML = "📹 Camera ON";
    micBtn.innerHTML = "🎤 Mic ON";
    
    showToast('Left live class', 'info');
}

function endLiveClass() {
    teacherLiveClassContainer.style.display = 'none';
    
    // Clear intervals
    if (peerUpdateInterval) clearInterval(peerUpdateInterval);
    if (qualityCheckInterval) clearInterval(qualityCheckInterval);
    
    // Reset states
    isCameraOn = true;
    isMicOn = true;
    teacherCameraBtn.innerHTML = "📹 Camera ON";
    teacherMicBtn.innerHTML = "🎤 Mic ON";
    
    showToast('Class ended successfully', 'info');
}

function toggleMicrophone() {
    isMicOn = !isMicOn;
    if (isMicOn) {
        micBtn.innerHTML = '🎤 Mic ON';
        teacherMicBtn.innerHTML = '🎤 Mic ON';
    } else {
        micBtn.innerHTML = '🔇 Mic OFF';
        teacherMicBtn.innerHTML = '🔇 Mic OFF';
    }
}

function toggleScreenShare() {
    isScreenSharing = !isScreenSharing;
    if (isScreenSharing) {
        screenBtn.innerHTML = '⏹️ Stop Sharing';
        screenBtn.style.background = 'var(--danger)';
        teacherScreenBtn.innerHTML = '⏹️ Stop Sharing';
        teacherScreenBtn.style.background = 'var(--danger)';
        showToast('Screen sharing started', 'info');
    } else {
        screenBtn.innerHTML = '🖥️ Share Screen';
        screenBtn.style.background = 'var(--warning)';
        teacherScreenBtn.innerHTML = '🖥️ Share Screen';
        teacherScreenBtn.style.background = 'var(--warning)';
        showToast('Screen sharing stopped', 'info');
    }
}

function muteAllStudents() {
    showToast('All students have been muted', 'info');
}

function recordClass() {
    recordClassBtn.innerHTML = '⏹️ Stop Recording';
    recordClassBtn.classList.remove('btn-primary');
    recordClassBtn.classList.add('btn-danger');
    showToast('Class recording started', 'info');
    
    // After 3 seconds, switch back to record button
    setTimeout(() => {
        recordClassBtn.innerHTML = '🔴 Record Class';
        recordClassBtn.classList.remove('btn-danger');
        recordClassBtn.classList.add('btn-primary');
        showToast('Class recording stopped and saved', 'success');
    }, 3000);
}

function downloadLecture(id) {
    if (!isOnline) {
        showToast('Cannot download in offline mode', 'error');
        return;
    }
    
    const lecture = mockDownloads.find(l => l.id === id);
    showToast(`Downloading ${lecture.title}...`, 'info');
    
    // Simulate download progress
    let progress = 0;
    const downloadInterval = setInterval(() => {
        progress += 10;
        showToast(`Downloading ${lecture.title}... ${progress}%`, 'info');
        
        if (progress >= 100) {
            clearInterval(downloadInterval);
            showToast(`${lecture.title} downloaded successfully!`, 'success');
        }
    }, 500);
}

function downloadResource(id) {
    if (!isOnline) {
        showToast('Cannot download in offline mode', 'error');
        return;
    }
    
    const resource = mockLibraryItems.find(r => r.id === id);
    showToast(`Downloading ${resource.title}...`, 'info');
    
    // Simulate download progress
    let progress = 0;
    const downloadInterval = setInterval(() => {
        progress += 15;
        showToast(`Downloading ${resource.title}... ${progress}%`, 'info');
        
        if (progress >= 100) {
            clearInterval(downloadInterval);
            showToast(`${resource.title} downloaded successfully!`, 'success');
        }
    }, 400);
}

function downloadRecordedLecture(id) {
    if (!isOnline) {
        showToast('Cannot download in offline mode', 'error');
        return;
    }
    
    const lecture = mockRecordedLectures.find(l => l.id === id);
    showToast(`Downloading ${lecture.title}...`, 'info');
    
    // Simulate download progress
    let progress = 0;
    const downloadInterval = setInterval(() => {
        progress += 12;
        showToast(`Downloading ${lecture.title}... ${progress}%`, 'info');
        
        if (progress >= 100) {
            clearInterval(downloadInterval);
            showToast(`${lecture.title} downloaded successfully!`, 'success');
        }
    }, 600);
}

function playRecordedLecture(id) {
    const lecture = mockRecordedLectures.find(l => l.id === id);
    showToast(`Playing ${lecture.title}...`, 'info');
    
    // In a real app, this would open a video player
    setTimeout(() => {
        showToast(`Now playing: ${lecture.title}`, 'success');
    }, 1000);
}

function startExam(id) {
    const exam = mockExams.find(e => e.id === id);
    showToast(`Starting ${exam.title}...`, 'info');
    
    setTimeout(() => {
        showToast(`${exam.title} started successfully!`, 'success');
        // In a real app, this would redirect to the exam interface
    }, 1500);
}

function viewResults(id) {
    showToast('Viewing exam results...', 'info');
}

function viewDetailedResult(id) {
    const result = mockResults.find(r => r.id === id);
    showToast(`Viewing detailed results for ${result.exam}`, 'info');
}

function uploadNotes() {
    showToast('Upload notes interface would open here', 'info');
}

function createExam() {
    showToast('Create exam interface would open here', 'info');
}

function viewTeacherResults() {
    showToast('Viewing student results and analytics...', 'info');
}

function scheduleClass() {
    showToast('Schedule class interface would open here', 'info');
}

function saveProfile() {
    const name = document.getElementById('editName').value;
    const email = document.getElementById('editEmail').value;
    const college = document.getElementById('editCollege').value;
    const stream = document.getElementById('editStream').value;
    const branch = document.getElementById('editBranch').value;
    const year = document.getElementById('editYear').value;
    
    if (!name || !email || !college || !stream || !branch || !year) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    // Update current user
    currentUser.name = name;
    currentUser.email = email;
    currentUser.college = college;
    currentUser.stream = stream;
    currentUser.branch = branch;
    currentUser.year = year;
    
    // Update profile display
    updateProfileDisplay();
    
    showToast('Profile updated successfully!', 'success');
}

// Initialize the application
function init() {
    // Initialize role selection
    initRoleSelection();
    
    // Set up event listeners for navigation
    homeLink.addEventListener('click', function(e) {
        e.preventDefault();
        showPage(homePage);
    });
    
    recordedLecturesLink.addEventListener('click', function(e) {
        e.preventDefault();
        showPage(recordedLecturesPage);
        
        // Load recorded lectures data
        recordedLecturesContainer.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
                <p>Loading recorded lectures...</p>
            </div>
        `;
        
        setTimeout(() => {
            renderRecordedLectures();
        }, 1500);
    });
    
    libraryLink.addEventListener('click', function(e) {
        e.preventDefault();
        if (!currentUser) {
            showToast('Please login to access the library', 'error');
            showPage(loginPage);
            return;
        }
        showPage(libraryPage);
        
        // Load library data
        libraryContainer.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
                <p>Loading library resources...</p>
            </div>
        `;
        
        setTimeout(() => {
            renderLibrary();
        }, 1500);
    });
    
    loginNavBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showPage(loginPage);
    });
    
    registerNavBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showPage(registerPage);
    });
    
    myProfileBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (!currentUser) {
            showPage(loginPage);
            return;
        }
        showPage(profilePage);
        updateProfileDisplay();
    });
    
    logoutNavBtn.addEventListener('click', function(e) {
        e.preventDefault();
        handleLogout();
    });
    
    // Home page buttons
    loginHeroBtn.addEventListener('click', function() {
        showPage(loginPage);
    });
    
    registerHeroBtn.addEventListener('click', function() {
        showPage(registerPage);
    });
    
    // Login page buttons
    backToHomeLogin.addEventListener('click', function() {
        showPage(homePage);
    });
    
    loginSubmitBtn.addEventListener('click', handleLogin);
    
    goToRegister.addEventListener('click', function(e) {
        e.preventDefault();
        showPage(registerPage);
    });
    
    // Register page buttons
    backToHomeRegister.addEventListener('click', function() {
        showPage(homePage);
    });
    
    registerForm.addEventListener('submit', handleRegister);
    
    cancelRegister.addEventListener('click', function() {
        showPage(homePage);
    });
    
    // Student Dashboard buttons
    refreshLectures.addEventListener('click', function() {
        studentLecturesContainer.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
                <p>Loading lectures...</p>
            </div>
        `;
        
        setTimeout(() => {
            renderLectures(studentLecturesContainer);
        }, 1500);
    });
    
    joinLiveBtn.addEventListener('click', joinLiveClass);
    leaveBtn.addEventListener('click', leaveLiveClass);
    micBtn.addEventListener('click', toggleMicrophone);
    cameraBtn.addEventListener('click', toggleCamera);
    screenBtn.addEventListener('click', toggleScreenShare);
    
    offlineToggle.addEventListener('change', function() {
        isOnline = !this.checked;
        
        if (isOnline) {
            showToast('Switched to Online Mode', 'success');
        } else {
            showToast('Switched to Offline Mode - Limited functionality available', 'warning');
            
            // If in live class, switch to audio only or leave
            if (!liveClassContainer.classList.contains('hidden')) {
                networkQuality = 25; // Force poor quality
                checkAndAdaptQuality();
            }
        }
        
        // Refresh data based on mode
        if (currentUser && currentUser.role === 'student') {
            loadStudentDashboardData();
        }
    });
    
    // Teacher Dashboard buttons
    hostMeetingBtn.addEventListener('click', hostLiveClass);
    endClassBtn.addEventListener('click', endLiveClass);
    teacherLeaveBtn.addEventListener('click', endLiveClass);
    teacherMicBtn.addEventListener('click', toggleMicrophone);
    teacherCameraBtn.addEventListener('click', toggleTeacherCamera);
    teacherScreenBtn.addEventListener('click', toggleScreenShare);
    muteAllBtn.addEventListener('click', muteAllStudents);
    recordClassBtn.addEventListener('click', recordClass);
    shareMaterialsBtn.addEventListener('click', function() {
        showToast('Sharing materials with students...', 'info');
    });
    
    teacherOfflineToggle.addEventListener('change', function() {
        isOnline = !this.checked;
        
        if (isOnline) {
            showToast('Switched to Online Mode', 'success');
        } else {
            showToast('Switched to Offline Mode - Limited functionality available', 'warning');
            
            // If in live class, switch to audio only or leave
            if (teacherLiveClassContainer.style.display !== 'none') {
                networkQuality = 25; // Force poor quality
                checkAndAdaptQuality();
            }
        }
    });
    
    // Teacher specific buttons
    uploadNotesBtn.addEventListener('click', uploadNotes);
    createExamBtn.addEventListener('click', createExam);
    viewResultsBtn.addEventListener('click', viewTeacherResults);
    scheduleClassBtn.addEventListener('click', scheduleClass);
    libraryUploadBtn.addEventListener('click', uploadNotes);
    
    // Profile page buttons
    saveProfileBtn.addEventListener('click', saveProfile);
    cancelEditBtn.addEventListener('click', function() {
        updateProfileDisplay();
    });
    
    // Recorded Lectures page buttons
    refreshRecordedLectures.addEventListener('click', function() {
        recordedLecturesContainer.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
                <p>Loading recorded lectures...</p>
            </div>
        `;
        
        setTimeout(() => {
            renderRecordedLectures();
        }, 1500);
    });
    
    // Initialize with home page
    showPage(homePage);
    
    // Simulate network quality changes
    networkCheckInterval = setInterval(simulateNetworkQuality, 5000);
    
    // Show welcome toast
    setTimeout(() => {
        showToast('Welcome to Remote Classroom for Rural Colleges!', 'info');
    }, 1000);
}

// Make some functions globally available for onclick handlers
window.joinLecture = function(id) {
    if (!isOnline) {
        showToast('Cannot join lecture in offline mode', 'error');
        return;
    }
    
    const lecture = mockLectures.find(l => l.id === id);
    showToast(`Joining ${lecture.title}...`, 'info');
    
    setTimeout(() => {
        joinLiveClass();
    }, 1500);
};

window.viewMaterials = function(id) {
    const lecture = mockLectures.find(l => l.id === id);
    showToast(`Viewing materials for ${lecture.title}`, 'info');
    showPage(libraryPage);
    
    // Load library data
    libraryContainer.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading library resources...</p>
        </div>
    `;
    
    setTimeout(() => {
        renderLibrary();
    }, 1500);
};

window.downloadLecture = downloadLecture;
window.downloadResource = downloadResource;
window.downloadRecordedLecture = downloadRecordedLecture;
window.playRecordedLecture = playRecordedLecture;
window.startExam = startExam;
window.viewResults = viewResults;
window.viewDetailedResult = viewDetailedResult;

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);