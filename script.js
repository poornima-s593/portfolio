
const form = document.querySelector(".contact-form form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const inputs = form.querySelectorAll("input");
    const message = form.querySelector("textarea");

    const details = [
        inputs[0].value,
        inputs[1].value,
        inputs[2].value,
        inputs[3].value,
        message.value
    ];

    // Get previously stored submissions
    let submissions = JSON.parse(
        localStorage.getItem("portfolioContacts") || "[]"
    );

    submissions.push(details);

    // Save submissions in browser storage
    localStorage.setItem(
        "portfolioContacts",
        JSON.stringify(submissions)
    );

    // Create CSV content
    const headings = [
        "Full Name",
        "Email",
        "Phone",
        "Subject",
        "Message"
    ];

    const csv = [headings, ...submissions]
        .map(row => row.map(value =>
            '"' + String(value).replace(/"/g, '""') + '"'
        ).join(","))
        .join("\n");

    // Download CSV file
    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Portfolio_Contacts.csv";
    link.click();

    URL.revokeObjectURL(link.href);

    alert("Thank you! Your details have been collected.");

    form.reset();
});
