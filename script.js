document.getElementById("requestBtn").addEventListener("click", () => {

    if (!navigator.geolocation) {
        document.getElementById("status").innerText =
            "❌ Geolocation not supported";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        position => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            // 🔴 OPEN GOOGLE MAPS – NEAREST HOSPITALS
            const hospitalMap =
                `https://www.google.com/maps/search/hospitals/@${latitude},${longitude},15z`;
            window.open(hospitalMap, "_blank");

            // Send location to server
            fetch("/emergency", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ latitude, longitude })
            })
            .then(res => res.json())
            .then(data => {
                document.getElementById("status").innerText =
                    "🚑 Ambulance dispatched! Nearest hospitals alerted.";
            })
            .catch(() => {
                document.getElementById("status").innerText =
                    "❌ Server error";
            });
        },
        () => {
            document.getElementById("status").innerText =
                "❌ Location permission denied";
        }
    );
});