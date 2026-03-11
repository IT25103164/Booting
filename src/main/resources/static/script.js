document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('searchForm');

    searchForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevents the page from refreshing

        // Grab values from the inputs
        const service = document.getElementById('serviceInput').value.trim();
        const location = document.getElementById('locationInput').value.trim();

        if (service === '' && location === '') {
            alert('Please enter a service or location to search.');
            return;
        }

        // Simulating sending data to a backend
        console.log(`Searching for: Service - ${service}, Location - ${location}`);

        // TODO: In the future, you will construct a URL or Fetch request here
        // Example: window.location.href = `/search?service=${service}&location=${location}`;

        alert(`Searching for ${service || 'all services'} in ${location || 'all locations'}...`);
    });
});