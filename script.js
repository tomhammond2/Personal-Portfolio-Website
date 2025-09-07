// Tabs Script
function showTab(button, tab) {
    // Reset buttons
    let tabs = button.parentElement.querySelectorAll('.tab');
    tabs.forEach(t => t.classList.remove('active'));

    // Activate clicked button
    button.classList.add('active');

    // Hide all content
    let contents = button.parentElement.parentElement.querySelectorAll('.tab-content');
    contents.forEach(c => c.classList.remove('active'));

    // Show selected content
    button.parentElement.parentElement.querySelector('.' + tab).classList.add('active');
}