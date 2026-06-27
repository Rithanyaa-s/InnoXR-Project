const loginBtn = document.getElementById("login-btn");

loginBtn.addEventListener("click", () => {

    document.getElementById("login-page").style.display = "none";
    document.getElementById("dashboard-page").style.display = "block";

    // Device Status Doughnut Chart
    const deviceCtx = document.getElementById("deviceChart");

    new Chart(deviceCtx, {
        type: "doughnut",

        data: {
            labels: ["Online Devices", "Offline Devices"],
            datasets: [{
                data: [18, 6],
                backgroundColor: [
                    "#2563eb",
                    "#ef4444"
                ]
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            plugins: {
                legend: {
                    position: "bottom"
                },

                title: {
                    display: true,
                    text: "Device Status Overview"
                }
            }
        }
    });

    // Campaign Performance Chart
    const campaignCtx = document.getElementById("campaignChart");

    new Chart(campaignCtx, {
        type: "bar",

        data: {
            labels: [
                "Summer Sale",
                "New Launch",
                "Festival Offer",
                "Electronics Expo"
            ],

            datasets: [{
                label: "Interactions",
                data: [4500, 3200, 2800, 1900]
            }]
        },

        options: {
            responsive: true,

            plugins: {
                title: {
                    display: true,
                    text: "Campaign Performance"
                }
            }
        }
    });

    // Weekly Interaction Trend
    const interactionCtx = document.getElementById("interactionChart");

    new Chart(interactionCtx, {
        type: "line",

        data: {
            labels: [
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"
            ],

            datasets: [{
                label: "Interactions",
                data: [1200, 1500, 1800, 2200, 2000, 2600, 3100],
                tension: 0.4
            }]
        },

        options: {
            responsive: true,

            plugins: {
                title: {
                    display: true,
                    text: "Weekly Interaction Trend"
                }
            }
        }
    });

});