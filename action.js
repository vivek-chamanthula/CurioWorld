$(document).ready(function () {
    $("#logout").on('click', function () {

        $(".main-container").fadeOut(300, function () {
            alert("You have been logged out successfully. Redirecting to the login page..");
            window.location.href = "login.html";
        });

    });
    $("#logo").on('click', function () {
        window.location.href = "index.html";
    });

    $("#submit").on('click', function () {
        let selected = $("#selection").val();
        if (selected === "wild") {
            $.getJSON("wild.json", function (data) {
                $("#content").empty();
                let animals = data[0].items;
                animals.forEach(animal_info => {
                    let wild_animal = `<div style="border:2px solid #eff6e0ff; padding:15px; margin:15px; width:300px; box-shadow:0 0 10px #01161eff; background-color:#aec3b0ff;">
                    <img src="${animal_info.image}" width="100%" style="border-radius:8px;"><br>
                    <strong style="font-style:italic; color:black; font-size:20px; padding-left:10px;">${animal_info.title}</strong><br>
                    <p style="color:black; font-size:19px; font-style:italic; word-spacing:2px; margin:10px;">${animal_info.description}</p>
                    <a href="${animal_info.link}" target="_blank" style="color:blue;">${animal_info.link}</a>
                </div>`;
                    $("#content").append(wild_animal);
                    console.log(wild_animal);

                });
            });
        }
        else if (selected === "universe") {
            $.get("universe.json", (data) => {
                $("#content").empty();
                let space = data[0].items;
                space.forEach(space_info => {
                    let universal = `<div style="border:2px solid #eff6e0ff; padding:15px; margin:15px; width:300px; box-shadow:0 0 10px #01161eff; background-color:#aec3b0ff;">
                    <img src="${space_info.image}" width="100%" style="border-radius:8px;"><br>
                    <strong style="font-style:italic; color:black; font-size:20px; padding-left:10px;">${space_info.title}</strong><br>
                    <p style="color:black; font-size:19px; font-style:italic; word-spacing:2px; margin:10px;">${space_info.description}</p>
                    <a href="${space_info.link}" target="_blank" style="color:blue;">${space_info.link}</a>
                </div>`;
                    $("#content").append(universal);
                    console.log(universal);
                });
            });
        }
        else if (selected === "wonders") {
            $.get("world.json", (data) => {
                $("#content").empty();
                let world = data[0].items;
                world.forEach(world_info => {
                    let wonder = `<div style="border:2px solid #eff6e0ff; padding:15px; margin:15px; width:300px; box-shadow:0 0 10px #01161eff; background-color:#aec3b0ff;">
                    <img src="${world_info.image}" width="100%" style="border-radius:8px;"><br>
                    <strong style="font-style:italic; color:black; font-size:20px; padding-left:10px;">${world_info.title}</strong><br>
                    <p style="color:black; font-size:19px; font-style:italic; word-spacing:2px; margin:10px;">${world_info.description}</p>
                    <a href="${world_info.link}" target="_blank" style="color:blue;">${world_info.link}</a>
                </div>`;
                    $("#content").append(wonder);
                    console.log(wonder);
                });
            });
        }
        else if (selected === "technology") {
            $.get("technology.json", (data) => {
                $("#content").empty();
                let zone = data[0].items;
                zone.forEach(technologys_info => {
                    let technologys = `<div style="border:2px solid #eff6e0ff; padding:15px; margin:15px; width:300px; box-shadow:0 0 10px #01161eff; background-color:#aec3b0ff;">
                    <img src="${technologys_info.image}" width="100%" style="border-radius:8px;"><br>
                    <strong style="font-style:italic; color:black; font-size:20px; padding-left:10px;">${technologys_info.title}</strong><br>
                    <p style="color:black; font-size:19px; font-style:italic; word-spacing:2px; margin:10px;">${technologys_info.description}</p>
                    <a href="${technologys_info.link}" target="_blank" style="color:blue;">${technologys_info.link}</a>
                </div>`;
                    $("#content").append(technologys);
                    console.log(technologys);
                });
            });
        }
        else {
            alert("Choose an option before proceeding...");
        }
    });


    /*const links = {
        wild: "https://en.wikipedia.org/wiki/Wildlife",
        universe: "https://en.wikipedia.org/w/index.php?fulltext=1&search=universe+and+space&title=Special%3ASearch&ns0=1",
        wonders: "https://en.wikipedia.org/wiki/Wonders_of_the_World",
        technology: "https://en.wikipedia.org/wiki/Technology"
    };

    $(".nav-item").on("click", function (e) {
        e.preventDefault(); // prevent default behavior
        const key = $(this).data("key"); // get data-key
        const url = links[key]; // get URL from object
        if (url) {
            $("#content1").attr("src", url); // load into iframe
        } else {
            console.warn("Link not found for key:", key);
        }
    });
    */
    $("#search-btn").on("click", function () {
        const query = $("#search-input").val().trim();
        if (query !== "") {
            const searchUrl = `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(query)}`;
            $("#content1").attr("src", searchUrl);
        }
    });

    const links = {
        // Wikipedia
        wild: "https://en.wikipedia.org/wiki/Wildlife",
        universe: "https://en.wikipedia.org/wiki/Universe",

        // YouTube
        wonders: "https://www.youtube.com/results?search_query=world+wonders",
        technology: "https://www.youtube.com/results?search_query=technology"
    };

    $(".nav-item").on("click", function (e) {
        e.preventDefault(); // prevent default link behavior

        const key = $(this).data("key");     // like 'wild', 'techvideo'
        const type = $(this).data("type");   // like 'wiki', 'youtube'
        const url = links[key];              // get the actual link

        if (url) {
            $("#content1").attr("src", url);   // load into iframe
            console.log("Loaded:", type, url);
        } else {
            console.warn("No URL found for key:", key);
        }
    });
});
