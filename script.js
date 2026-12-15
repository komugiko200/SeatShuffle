
const groups = [
    { name: "group-a", count: 4 },
    { name: "group-b", count: 8 },
    { name: "group-c", count: 4 },
    { name: "group-d", count: 4 },
    { name: "group-e", count: 4 }
];

let seatNumber = 1;

groups.forEach(group => {
    const container = document.querySelector("." + group.name);

    for (let i = 0; i < group.count; i++) {
        const seat = document.createElement("div");

        seat.className = "seat";
        seat.id = "seat-" + seatNumber;
        seat.textContent = seatNumber;

        container.appendChild(seat);
        seatNumber++;
    }
});