<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $name = htmlspecialchars($_POST['fullName'] ?? '');
    $email = htmlspecialchars($_POST['email'] ?? '');
    $phone = htmlspecialchars($_POST['phone'] ?? '');
    $rooms = htmlspecialchars($_POST['rooms'] ?? '');
    $checkIn = htmlspecialchars($_POST['checkIn'] ?? '');
    $checkOut = htmlspecialchars($_POST['checkOut'] ?? '');
    $hotelBudget = htmlspecialchars($_POST['hotelBudget'] ?? '');

    $to = 'info@astro2026.org, rizonpit@gmail.com, somitraupadhyay1622@outlook.com';
    $subject = "New Hotel Booking Request from CIRSE 2026 - $name";

    $email_body = "
    New Hotel Booking Request:

    Name: $name
    Email: $email
    Phone: $phone
    Number of Rooms: $rooms
    Check In: $checkIn
    Check Out: $checkOut
    Hotel Budget: $hotelBudget
    ";

    $headers = "From: info@astro2026.org\r\n";
    $headers .= "Reply-To: $email\r\n";

    if (mail($to, $subject, $email_body, $headers)) {
        echo json_encode([
            'success' => true,
            'message' => 'Email sent successfully'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Email failed'
        ]);
    }

} else {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request'
    ]);
}
?>