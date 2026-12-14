const loadingOverlay = document.querySelector(".loding");
const waitStatus = document.querySelector(".wait-status");
const round1 = document.querySelector(".round1");
//login Select

const loginSection = document.querySelector(".login-section");

const loginContainer = document.querySelector(".login-container");

const loginHeading = document.querySelector(".login-heading");


const userName = document.querySelector(".userNameInput");
const password = document.querySelector(".userPassword");

const loginBtn = document.querySelector(".loginBtn").addEventListener("click", () => {

    event.preventDefault();


    const userName = document.querySelector(".userNameInput").value;
    const password = document.querySelector(".userPassword").value;


    if (userName !== "" && password !== "") {


        if (userName === "Robin") {

            if (password === "W14011" || password === "w14011") {
                loginHeading.style = "transition: 5s"
                loginHeading.innerHTML = "Success";

                setTimeout(() => {

                    if (window.innerWidth < 600) {
                        mobileNavContainer.style.display = "block";
                        openMenu.style.display = "block";
                    }

                    loginSection.style.display = "none";
                    navBar.style.display = "flex";
                    homepageSection.style = "display: flex";
                    navHome.style = "background: black; color: white";
                    lightTheme.style = "background: white";
                    //round1.style.display = "none";

                }, 1000)
                //round1.style.display = "flex";
            }

            else {

                if (window.innerWidth < 600) {

                    alert("Invalid Password");
                    userName.value = "";
                }

                else {
                    loginHeading.innerHTML = "Invaid Password";
                    userName.value = "";
                }
            }

        }

        else {

            if(window.innerWidth < 600) {
                alert("Invalid UserName");
                    
            }

            else {
                loginHeading.innerHTML = "Invalid UserName";
                userName.value = "";
            }
        }

    }

    else {

        alert("Enter Your UserName & Password");
    }


})

// Mobile Screen 
const mobileNavContainer = document.querySelector(".mobile-nav-btn");
const openMenu = document.querySelector(".mobile-open-menu");

loadingOverlay.addEventListener("click",()=>{
    if (window.innerWidth < 600) {
        navBar.style = "left: -700px";
        loadingOverlay.style.display = "none";
        openMenu.style.display = "block";
        
    }
})

openMenu.addEventListener("click", () => {

    navBar.style = "left: 0px";
    openMenu.style.display = "none";
    loadingOverlay.style.display = "block";
    waitStatus.style.display = "none";
    round1.style.display = "none";
})


const body = document.querySelector("body");

const lightTheme = document.querySelector(".light-theme");
const darkTheme = document.querySelector(".dark-theme");

darkTheme.addEventListener("click", () => {

    lightTheme.style = "background: ;";
    darkTheme.style = "background: white";

    body.style = "background: linear-gradient(to right, rgb(35, 35, 216), rgb(22, 162, 218), rgb(13, 126, 240), rgb(192, 18, 192));";


});

lightTheme.addEventListener("click", () => {

    lightTheme.style = "background: white;";
    darkTheme.style = "background: ";

    body.style = "background: ;";

});


//homepage sction
const homepageSection = document.querySelector(".homepage-section");

//navbar section
const navBar = document.querySelector("nav");

const navHome = document.querySelector(".home");

navHome.addEventListener("click", () => {

    if (window.innerWidth < 600) {
        navBar.style = "left: -700px";
        
        openMenu.style.display = "block";
        loadingOverlay.style.display = "none";
    }

    homepageSection.style = "display: flex";

    navHome.style = "background: black ; color: white";
    navIdCard.style = "background: ; color: ";
    navKbReducer.style = "background: ; color: ";
    navAppllication.style = "background: ; color: ";
    navAbout.style = "background: ; color: ";

    idCardPage.style.display = "none";
    idCardMenu.style = "left: -600px";
    kbReducerContainer.style.display = "none";
})

const navIdCard = document.querySelector(".idCard");

navIdCard.addEventListener("click", () => {

    if (window.innerWidth < 600) {
        navBar.style = "left: -700px";
        openMenu.style.display = "block";
        loadingOverlay.style.display = "none";
    }

    homepageSection.style = "display: none";

    navIdCard.style = "background: black; color: white";
    navHome.style = "background: ; color: ;";
    navKbReducer.style = "background: ; color: ";
    navAppllication.style = "background: ; color: ";
    navAbout.style = "background: ; color: ";

    idCardPage.style.display = "flex";
    kbReducerContainer.style.display = "none";
})

const navKbReducer = document.querySelector(".kbReducer");

navKbReducer.addEventListener("click", () => {

    if (window.innerWidth < 600) {
        navBar.style = "left: -700px";
        openMenu.style.display = "block";
        loadingOverlay.style.display = "none";
    }

    homepageSection.style = "display: none";

    navKbReducer.style = "background: black; color: white";
    navIdCard.style = "background: ; color: ";
    navHome.style = "background: none; color: ";
    navAppllication.style = "background: ; color: ";
    navAbout.style = "background: ; color: ";

    idCardPage.style.display = "none";
    idCardMenu.style = "left: -600px";
    kbReducerContainer.style.display = "block";
})

const navAppllication = document.querySelector(".appllication");

navAppllication.addEventListener("click", () => {

    alert("This feature will be available soon");

    homepageSection.style = "display: none";

    navAppllication.style = "background: black; color: white";
    navKbReducer.style = "background: ; color: ";
    navIdCard.style = "background: ; color: ";
    navHome.style = "background: none; color: ";
    navAbout.style = "background: ; color: ";

    idCardPage.style.display = "none";
    idCardMenu.style = "left: -600px";
    kbReducerContainer.style.display = "none";
})

const navAbout = document.querySelector(".about");

navAbout.addEventListener("click", () => {
    alert("This feature will be available soon");

    homepageSection.style = "display: none";

    navAbout.style = "background: black; color: white";
    navAppllication.style = "background: ; color: ";
    navKbReducer.style = "background: ; color: ";
    navIdCard.style = "background: ; color: ";
    navHome.style = "background: none; color: ";

    idCardPage.style.display = "none";
    idCardMenu.style = "left: -600px";
    kbReducerContainer.style.display = "none";
})

const navLogoff = document.querySelector(".logoff");

navLogoff.addEventListener("click", () => {

    if (window.innerWidth < 600) {
        mobileNavContainer.style.display = "none";
        loginHeading.innerHTML = "Hello!";
        navBar.style = "left: -700px";
        openMenu.style.display = "none";
        loadingOverlay.style.display = "none";
    }

    loginHeading.innerHTML = "Hello!";

    homepageSection.style = "display: none";

    darkTheme.style = "background: ;";

    navAbout.style = "background: ; color: ";
    navAppllication.style = "background: ; color: ";
    navKbReducer.style = "background: ; color: ";
    navIdCard.style = "background: ; color: ";
    navHome.style = "background: none; color: ";

    idCardPage.style.display = "none";
    idCardMenu.style = "left: -600px";

    loginSection.style.display = "flex";

    navBar.style.display = "none";
    kbReducerContainer.style.display = "none";

    userName.value = "";
    password.value = "";
})

//id Card page
const inputSection = document.querySelector(".input-section");
const idCardPageBtnSection = document.querySelector(".idCardPage-btn-section");

//idCard Page Menu Section
const idCardMenu = document.querySelector(".idCardMenu");
const idCardMenuOpenIcon = document.querySelector(".adress-color-opIcon");
const idCardMenuCloseIcon = document.querySelector(".address-close-icon");

idCardMenuOpenIcon.addEventListener("click", () => {

    idCardMenu.style = "left: 0px";
})

idCardMenuCloseIcon.addEventListener("click", () => {

    idCardMenu.style = "left: -600px";
})

// img Kb Reducer Section

const kbReducerContainer = document.querySelector(".kb-reducer-container");


// =========================================
// ELEMENTS
// =========================================

const excelFile = document.getElementById("excelFile");
const photoFiles = document.getElementById("photoFiles");

const excelStatus = document.getElementById("excelStatus");
const photoStatus = document.getElementById("photoStatus");

const generateBtn = document.getElementById("generateBtn");
const pdfBtn = document.getElementById("pdfBtn");
const clearBtn = document.getElementById("clearBtn");
const closeBar = document.getElementById("closeBar");
const backBtn = document.getElementById("backBtn");

const cardsContainer = document.getElementById("cardsContainer");
const cardTemplate = document.querySelector(".card-template");

const companyName = document.getElementById("companyName");

const address1 = document.getElementById("address1");
const address2 = document.getElementById("address2");
const address3 = document.getElementById("address3");

const headerColor = document.getElementById("headerColor");

const idCardPage = document.querySelector(".idCardPage");
const idCardPage2 = document.querySelector(".idCardPage2");


// =========================================
// VARIABLES
// =========================================

let employeeData = [];
let photos = {};


// =========================================
// DOWNLOAD EXCEL FORMAT
// =========================================

const downloadExcelBtn = document.getElementById("downloadExcelBtn");

if (downloadExcelBtn) {
    downloadExcelBtn.addEventListener("click", () => {

        const data = [
            {
                "EMP ID": "001",
                "EMP NAME": "SAMPLE EMPLOYEE 1",
                "DEPARTMENT": "HR",
                "SUB DEPARTMENT": "ADMIN",
                "DOJ": "01-01-2025",
                "GENDER": "Male",
                "DOB": "10-05-1995",
                "RESIDENCE": "LABOUR SHED-I"
            },
            {
                "EMP ID": "002",
                "EMP NAME": "SAMPLE EMPLOYEE 2",
                "DEPARTMENT": "PRODUCTION",
                "SUB DEPARTMENT": "SOLAR",
                "DOJ": "15-02-2025",
                "GENDER": "Female",
                "DOB": "20-08-1996",
                "RESIDENCE": "DAYSCHOLAR"
            }
        ];

        const worksheet = XLSX.utils.json_to_sheet(data);

        worksheet["!cols"] = [
            { wch: 15 },
            { wch: 25 },
            { wch: 20 },
            { wch: 22 },
            { wch: 15 },
            { wch: 12 },
            { wch: 15 },
            { wch: 18 }
        ];

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Employees"
        );

        XLSX.writeFile(
            workbook,
            "Workforce IdCard Format.xlsx"
        );
    });
}


// =========================================
// EXCEL UPLOAD
// =========================================

excelFile.addEventListener("change", function (event) {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        try {
            const data = new Uint8Array(e.target.result);

            const workbook = XLSX.read(data, {
                type: "array"
            });

            const sheetName = workbook.SheetNames[0];

            const worksheet = workbook.Sheets[sheetName];

            employeeData = XLSX.utils.sheet_to_json(
                worksheet,
                {
                    defval: ""
                }
            );

            excelStatus.textContent =
                employeeData.length + " employee records loaded";

            console.log(employeeData);

        } catch (error) {
            console.error(error);

            excelStatus.textContent = "Excel file error";
        }
    };

    reader.readAsArrayBuffer(file);
});


// =========================================
// PHOTO UPLOAD
// =========================================

photoFiles.addEventListener("change", function (event) {

    const files = event.target.files;

    photos = {};

    if (!files.length) {
        photoStatus.textContent = "No photos selected";
        return;
    }

    let loadedCount = 0;

    Array.from(files).forEach(function (file) {

        const reader = new FileReader();

        reader.onload = function (e) {

            const fileName = file.name
                .split(".")
                .slice(0, -1)
                .join(".")
                .trim()
                .toLowerCase();

            photos[fileName] = e.target.result;

            loadedCount++;

            photoStatus.textContent =
                loadedCount + " photos selected";
        };

        reader.readAsDataURL(file);
    });
});


// =========================================
// GET VALUE
// =========================================

function getValue(employee, keys) {

    for (const key of keys) {

        const foundKey = Object.keys(employee).find(
            function (excelKey) {
                return (
                    excelKey.trim().toLowerCase() ===
                    key.trim().toLowerCase()
                );
            }
        );

        if (
            foundKey &&
            employee[foundKey] !== undefined &&
            employee[foundKey] !== null &&
            employee[foundKey] !== ""
        ) {
            return employee[foundKey];
        }
    }

    return "";
}

// =========================================
// DATE FORMAT
// =========================================

function formatDate(value) {

    if (!value) {
        return "";
    }

    // Excel serial date
    if (typeof value === "number") {

        const date = XLSX.SSF.parse_date_code(value);

        if (date) {
            return (
                String(date.d).padStart(2, "0") +
                "-" +
                String(date.m).padStart(2, "0") +
                "-" +
                date.y
            );
        }
    }

    return value;
}


// =========================================
// GENERATE BUTTON
// =========================================

generateBtn.addEventListener("click", function () {

    if (employeeData.length === 0) {
        alert("Please upload Excel file first.");
        return;
    }

    // Hide input page
    if (window.innerWidth < 600) {
        navBar.style.display = "none";
        closeMenu.style.display = "none";
        openMenu.style.display = "none";
    }

    navBar.style = "display : none";
    idCardPage.style.display = "none";
    idCardPage2.style.display = "grid";

    // Show cards
    cardsContainer.classList.add("active");

    generateCards();
});


// =========================================
// GENERATE A4 PAGES
// =========================================

function generateCards() {

    // Clear previous cards
    cardsContainer.innerHTML = "";

    let currentPage = null;

    employeeData.forEach(function (employee, index) {

        // New A4 page every 10 cards
        if (index % 10 === 0) {

            currentPage = document.createElement("div");

            currentPage.className = "a4-page";

            currentPage.dataset.page =
                Math.floor(index / 10) + 1;

            cardsContainer.appendChild(currentPage);
        }

        // Clone card
        const card = cardTemplate.cloneNode(true);

        card.classList.remove("card-template");
        card.classList.add("generated-card");

        card.style.display = "block";


        // =================================
        // EMPLOYEE DATA
        // =================================

        const empId = getValue(employee, [
            "EMP ID",
            "EMP_ID",
            "Employee ID",
            "Employee_ID",
            "ID"
        ]);

        const empName = getValue(employee, [
            "EMP NAME",
            "EMP_NAME",
            "Employee Name",
            "Employee_Name",
            "NAME"
        ]);

        const dept = getValue(employee, [
            "DEPT",
            "DEPARTMENT",
            "Department",
            "department"
        ]);

        const subDept = getValue(employee, [
            "SUB-DEPT",
            "SUB DEPT",
            "SUB_DEPT",
            "SUB DEPARTMENT",
            "Sub Department",
            "sub department"
        ]);

        const doj = getValue(employee, [
            "DOJ",
            "Date of Joining",
            "Joining Date"
        ]);

        const gender = getValue(employee, [
            "GENDER",
            "Gender"
        ]);

        const dob = getValue(employee, [
            "DOB",
            "Date of Birth"
        ]);

        const residence = getValue(employee, [
            "RESIDENCE",
            "Residence"
        ]);


        // =================================
        // SET EMPLOYEE DATA
        // =================================

        const empIdElement = card.querySelector(".emp-id");
        const empNameElement = card.querySelector(".emp-name");
        const deptElement = card.querySelector(".dept");
        const subDeptElement = card.querySelector(".sub-dept");
        const dojElement = card.querySelector(".doj");
        const genderElement = card.querySelector(".gender");
        const dobElement = card.querySelector(".dob");

        if (empIdElement) {
            empIdElement.textContent = empId;
        }

        if (empNameElement) {
            empNameElement.textContent = empName;
        }

        if (deptElement) {
            deptElement.textContent = dept;
        }

        if (subDeptElement) {
            subDeptElement.textContent = subDept;
        }

        if (dojElement) {
            dojElement.textContent = formatDate(doj);
        }

        if (genderElement) {
            genderElement.textContent = gender;
        }

        if (dobElement) {
            dobElement.textContent = formatDate(dob);
        }


        // =================================
        // COMPANY DETAILS
        // =================================

        const cardCompany = card.querySelector(".company-name");
        const cardAddress1 = card.querySelector(".address1");
        const cardAddress2 = card.querySelector(".address2");
        const cardAddress3 = card.querySelector(".address3");

        if (cardCompany) {
            cardCompany.textContent = companyName.value;
        }

        if (cardAddress1) {
            cardAddress1.textContent = address1.value;
        }

        if (cardAddress2) {
            cardAddress2.textContent = address2.value;
        }

        if (cardAddress3) {
            cardAddress3.textContent = address3.value;
        }


        // =================================
        // HEADER COLOR
        // =================================

        const header = card.querySelector(".card-header");

        if (header) {

            let residenceColor = "";

            const residenceValue = String(residence);

            if (residenceValue === "DAYSCHOLAR") {
                residenceColor = "#adc086";

            } else if (residenceValue === "LABOUR SHED-II") {
                residenceColor = "#c3add8";

            } else if (residenceValue === "HOSTELLER") {
                residenceColor = "#a2cbd6";

            } else if (residenceValue === "LABOUR SHED-I") {
                residenceColor = "#f3f33d";
            }

            header.style.backgroundColor = residenceColor;
        }


        // =================================
        // EMPLOYEE PHOTO
        // =================================

        const employeePhoto = card.querySelector(".employee-photo");

        const photoPlaceholder = card.querySelector(".photo-placeholder");

        const photoKey = String(empId)
            .trim()
            .toLowerCase();

        if (photos[photoKey]) {

            employeePhoto.src = photos[photoKey];

            employeePhoto.classList.add("loaded");

            if (photoPlaceholder) {
                photoPlaceholder.style.display = "none";
            }

        } else {

            employeePhoto.style.display = "none";

            if (photoPlaceholder) {
                photoPlaceholder.style.display = "flex";
            }
        }


        // =================================
        // ADD CARD TO A4 PAGE
        // =================================

        currentPage.appendChild(card);

    });

    console.log(employeeData.length + " ID cards generated.");
}

// =========================================
// WAIT FOR IMAGES BEFORE PDF EXPORT
// =========================================

async function waitForExportImages(container) {

    const images = Array.from(
        container.querySelectorAll("img")
    );

    await Promise.all(images.map(async (img) => {

        if (!img.src) return;

        if (!img.complete) {

            await new Promise((resolve) => {

                img.addEventListener("load", resolve, {
                    once: true
                });

                img.addEventListener("error", resolve, {
                    once: true
                });
            });
        }

        if (typeof img.decode === "function") {

            try {
                await img.decode();

            } catch (error) {
                // Continue PDF creation if an optional image cannot be decoded.
            }
        }
    }));
}


// =========================================
// PDF GENERATION
// =========================================

pdfBtn.addEventListener("click", async function () {


    const pages = document.querySelectorAll(".a4-page");
    loadingOverlay.style.display = "flex";

    if (pages.length === 0) {
        alert("Please generate ID cards first.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
    });

    for (let i = 0; i < pages.length; i++) {

        if (i > 0) {
            pdf.addPage();
        }

        // Wait until every logo/photo/signature is fully loaded
        await waitForExportImages(pages[i]);

        const canvas = await html2canvas(pages[i], {

            // Higher render density for sharper text and photos.
            // Card dimensions/alignment are unchanged.
            scale: 6,

            useCORS: true,
            backgroundColor: "#ffffff",
            imageTimeout: 0,
            logging: false
        });

        // PNG keeps the rendered page lossless.
        const image = canvas.toDataURL("image/png");

        pdf.addImage(
            image,
            "PNG",
            0,
            0,
            210,
            297,
            undefined,
            "NONE"
        );
    }

    pdf.save("Employee-ID-Cards-A4.pdf");
    loadingOverlay.style.display = "none";
});


// =========================================
// CLEAR
// =========================================

clearBtn.addEventListener("click", function () {

    employeeData = [];
    photos = {};

    excelFile.value = "";
    photoFiles.value = "";

    excelStatus.textContent = "No Excel selected";
    photoStatus.textContent = "No photos selected";

    cardsContainer.innerHTML = "";

    cardsContainer.classList.remove("active");
});

closeBar.addEventListener("click", function () {

    cardsContainer.innerHTML = "";

    cardsContainer.classList.remove("active");

    if (window.innerWidth < 600) {
        navBar.style.display = "none";
        closeMenu.style.display = "none";
        openMenu.style.display = "block";
    }

    idCardPage.style.display = "flex";
    idCardPage2.style.display = "none";

    navBar.style.display = "flex";

});

backBtn.addEventListener("click", function () {

    if (window.innerWidth < 600) {
        navBar.style.display = "none";
        closeMenu.style.display = "none";
        openMenu.style.display = "block";
    }

    idCardPage.style.display = "flex";
    idCardPage2.style.display = "none";

    navBar.style.display = "flex";

});

//Img Kb reducer
const MAX_SIZE = 95 * 1024;
const TARGET_SIZE = 92 * 1024;

const fileInput =
    document.getElementById("fileInput");

const statusText =
    document.getElementById("status");

const progressBar =
    document.getElementById("progressBar");

const resultBody =
    document.getElementById("resultBody");

const downloadBtn =
    document.getElementById("downloadBtn");


let zip = null;


/* =========================================
   FORMAT SIZE
========================================= */

function kb(bytes) {

    return (
        bytes / 1024
    ).toFixed(1) + " KB";

}


/* =========================================
   CHECK IMAGE
========================================= */

function isImage(file) {

    return file.type.startsWith("image/");

}


/* =========================================
   LOAD IMAGE
========================================= */

function loadImage(file) {

    return new Promise((resolve, reject) => {

        const url =
            URL.createObjectURL(file);

        const img =
            new Image();

        img.onload = function () {

            URL.revokeObjectURL(url);

            resolve(img);

        };

        img.onerror = function () {

            URL.revokeObjectURL(url);

            reject(
                new Error("Image loading failed")
            );

        };

        img.src = url;

    });

}


/* =========================================
   CANVAS TO JPEG
========================================= */

function makeJpeg(canvas, quality) {

    return new Promise((resolve, reject) => {

        canvas.toBlob(
            function (blob) {

                if (!blob) {

                    reject(
                        new Error(
                            "Browser could not create JPEG"
                        )
                    );

                    return;

                }

                resolve(blob);

            },
            "image/jpeg",
            quality
        );

    });

}


/* =========================================
   COMPRESS IMAGE
========================================= */

async function compressImage(file) {

    const img =
        await loadImage(file);


    let width =
        img.naturalWidth;

    let height =
        img.naturalHeight;


    /*
        First try original dimensions.
    */

    let canvas =
        document.createElement("canvas");

    let ctx =
        canvas.getContext("2d");


    canvas.width =
        width;

    canvas.height =
        height;


    ctx.fillStyle = "#ffffff";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );


    ctx.drawImage(
        img,
        0,
        0,
        width,
        height
    );


    /*
        Binary search JPEG quality.
    */

    let low = 0.05;
    let high = 0.95;

    let best = null;


    for (let i = 0; i < 12; i++) {

        const quality =
            (low + high) / 2;

        const blob =
            await makeJpeg(
                canvas,
                quality
            );


        if (blob.size <= TARGET_SIZE) {

            best = blob;

            low = quality;

        } else {

            high = quality;

        }

    }


    /*
        If 92 KB achieved,
        return it.
    */

    if (best) {

        return best;

    }


    /*
        If quality alone cannot make
        it small enough, reduce dimensions.
    */

    let scale = 0.90;


    for (let attempt = 0; attempt < 20; attempt++) {

        width =
            Math.max(
                200,
                Math.round(
                    img.naturalWidth * scale
                )
            );


        height =
            Math.max(
                200,
                Math.round(
                    img.naturalHeight * scale
                )
            );


        canvas =
            document.createElement("canvas");


        canvas.width =
            width;

        canvas.height =
            height;


        ctx =
            canvas.getContext("2d");


        ctx.fillStyle =
            "#ffffff";


        ctx.fillRect(
            0,
            0,
            width,
            height
        );


        ctx.drawImage(
            img,
            0,
            0,
            width,
            height
        );


        low = 0.05;
        high = 0.95;
        best = null;


        for (let i = 0; i < 12; i++) {

            const quality =
                (low + high) / 2;

            const blob =
                await makeJpeg(
                    canvas,
                    quality
                );


            if (blob.size <= TARGET_SIZE) {

                best = blob;

                low = quality;

            } else {

                high = quality;

            }

        }


        if (best) {

            return best;

        }


        scale -= 0.05;

    }


    /*
        Final emergency compression.
    */

    return await makeJpeg(
        canvas,
        0.20
    );

}


/* =========================================
   FILE NAME
========================================= */

function jpegName(name) {

    const dot =
        name.lastIndexOf(".");

    if (dot === -1) {

        return name + ".jpg";

    }

    return (
        name.substring(0, dot) +
        ".jpg"
    );

}


/* =========================================
   PROCESS FOLDER
========================================= */

fileInput.addEventListener(
    "change",
    async function () {

        const files =
            Array.from(
                fileInput.files
            ).filter(isImage);


        if (files.length === 0) {

            statusText.textContent =
                "No images found.";

            return;

        }


        /*
            Check JSZip
        */

        if (typeof JSZip === "undefined") {

            statusText.textContent =
                "JSZip failed to load. Check internet connection.";

            return;

        }


        zip =
            new JSZip();


        resultBody.innerHTML =
            "";

        progressBar.style.width =
            "0%";


        downloadBtn.disabled =
            true;


        let processed = 0;


        statusText.textContent =
            "Processing images...";


        for (
            let i = 0;
            i < files.length;
            i++
        ) {

            const file =
                files[i];


            try {

                let outputBlob;

                let outputName;

                let result;


                /*
                =================================
                95 KB OR BELOW
                =================================
                */

                if (
                    file.size <=
                    MAX_SIZE
                ) {

                    outputBlob =
                        file;

                    outputName =
                        file.name;

                    result =
                        "Unchanged";

                }

                /*
                =================================
                ABOVE 95 KB
                =================================
                */

                else {

                    outputBlob =
                        await compressImage(
                            file
                        );

                    outputName =
                        jpegName(
                            file.name
                        );

                    result =
                        "Compressed";

                }


                /*
                =================================
                ADD TO ZIP
                =================================
                */

                zip.file(
                    outputName,
                    outputBlob
                );


                /*
                =================================
                RESULT TABLE
                =================================
                */

                const tr =
                    document.createElement("tr");


                const statusClass =
                    result === "Compressed"
                        ? "blue"
                        : "green";


                tr.innerHTML = `
                    <td>${escapeHtml(file.name)}</td>
                    <td>${kb(file.size)}</td>
                    <td>${kb(outputBlob.size)}</td>
                    <td class="${statusClass}">
                        ${result}
                    </td>
                `;


                resultBody.appendChild(tr);


                processed++;


                const percent =
                    Math.round(
                        (
                            processed /
                            files.length
                        ) * 100
                    );


                progressBar.style.width =
                    percent + "%";


                statusText.textContent =
                    `Processing ${processed} / ${files.length}`;


                /*
                    Give browser time to update UI.
                */

                await new Promise(
                    resolve =>
                        setTimeout(
                            resolve,
                            10
                        )
                );

            }
            catch (error) {

                console.error(
                    file.name,
                    error
                );


                const tr =
                    document.createElement("tr");


                tr.innerHTML = `
                    <td>${escapeHtml(file.name)}</td>
                    <td>${kb(file.size)}</td>
                    <td>-</td>
                    <td class="red">
                        Error
                    </td>
                `;


                resultBody.appendChild(tr);

            }

        }


        progressBar.style.width =
            "100%";


        statusText.textContent =
            `${processed} images ready for download.`;


        downloadBtn.disabled =
            false;

    }
);


/* =========================================
   DOWNLOAD ZIP
========================================= */

downloadBtn.addEventListener(
    "click",
    async function () {

        if (!zip) {

            return;

        }


        downloadBtn.disabled =
            true;


        statusText.textContent =
            "Creating ZIP...";


        try {

            const blob =
                await zip.generateAsync({
                    type: "blob"
                });


            const url =
                URL.createObjectURL(blob);


            const a =
                document.createElement("a");


            a.href =
                url;

            a.download =
                "compressed_images.zip";


            document.body.appendChild(a);

            a.click();

            document.body.removeChild(a);


            URL.revokeObjectURL(url);


            statusText.textContent =
                "ZIP downloaded successfully.";

        }
        catch (error) {

            console.error(error);

            statusText.textContent =
                "ZIP creation failed.";

        }


        downloadBtn.disabled =
            false;

    }
);


/* =========================================
   HTML ESCAPE
========================================= */

function escapeHtml(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}