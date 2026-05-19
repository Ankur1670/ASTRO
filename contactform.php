<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $name = htmlspecialchars($_POST['name'] ?? '');
    $email = htmlspecialchars($_POST['email'] ?? '');
    $phone = htmlspecialchars($_POST['phone'] ?? '');
    $subject = htmlspecialchars($_POST['subject'] ?? '');
    $message = htmlspecialchars($_POST['message'] ?? '');

    $to = 'info@astro2026.org, rizonpit@gmail.com, somitraupadhyay1622@outlook.com';
    $mail_subject = "New Contact Form Submission from CIRSE 2026 - $name";

    $email_body = "
    New Contact Inquiry:

    Name: $name
    Email: $email
    Phone: $phone
    Subject: $subject

    Message:
    $message
    ";

    $headers = "From: info@astro2026.org\r\n";
    $headers .= "Reply-To: $email\r\n";

    if (mail($to, $mail_subject, $email_body, $headers)) {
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