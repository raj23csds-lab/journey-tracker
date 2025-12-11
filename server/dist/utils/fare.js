// Simple fare calculation using distance brackets (customize as needed)
export function calculateFare(distanceKm) {
    if (distanceKm <= 2)
        return 10;
    if (distanceKm <= 5)
        return 20;
    if (distanceKm <= 10)
        return 30;
    if (distanceKm <= 20)
        return 40;
    return 50 + Math.ceil(distanceKm - 20) * 2;
}
