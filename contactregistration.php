<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    // Basic fields
    $name = htmlspecialchars($_POST['name'] ?? '');
    $phone = htmlspecialchars($_POST['contactNumber'] ?? '');
    $email = htmlspecialchars($_POST['email'] ?? '');

    // Additional fields from form
    $country = htmlspecialchars($_POST['country'] ?? '');
    $delegates = htmlspecialchars($_POST['delegates'] ?? '');
    $address = htmlspecialchars($_POST['address'] ?? '');
    $occupation = htmlspecialchars($_POST['occupation'] ?? '');

    $to = 'info@astro2026.org, rizonpit@gmail.com, somitraupadhyay1622@outlook.com';
    $subject = "New CIRSE 2026 Registration - $name";

    $email_body = "
    New Registration Received from CIRSE 2026 registration Form:

    Name: $name
    Phone: $phone
    Email: $email
    Country: $country
    Number of Delegates: $delegates
    Address: $address
    Occupation: $occupation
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
            'message' => 'Email failed to send'
        ]);
    }

} else {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
}
?>