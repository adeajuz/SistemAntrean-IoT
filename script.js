
const queueRef = database.ref("antrian");

queueRef.on("value", (snapshot) => {
    const data = snapshot.val();
    if (data) {
        document.getElementById("current").innerText = data.current || "A000";
        document.getElementById("next").innerText = data.next || "A000";
        document.getElementById("total").innerText = data.total_today || 0;
        document.getElementById("served").innerText = data.served || 0;
        document.getElementById("remaining").innerText = data.remaining || 0;
    }
});

// Jam realtime
function updateClock() {
    const now = new Date();
    document.getElementById("clock").innerText =
        now.toLocaleDateString() + " " + now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();
