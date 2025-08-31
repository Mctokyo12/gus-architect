<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
    


try {
    $db = new pdo("mysql:host=localhost;dbname=architecture", "root" , "");
} catch (\Throwable $th) {
    die("erreur: ". $th->getMessage());
}

if(isset($_POST['name']) && isset($_POST['email']) && isset($_POST['subject']) && isset($_POST['content'])){
    if (!empty($_POST['name']) && !empty($_POST['email']) && !empty($_POST['subject']) && !empty($_POST['content'])) {
        $name = htmlspecialchars($_POST['name']);
        $email = htmlspecialchars($_POST['email']);
        $subject = htmlspecialchars($_POST['subject']);
        $content = htmlspecialchars($_POST['content']);

        $sql = "INSERT INTO users (name , email , subject , content ) values (?,?,?,?)";
        $requete =  $db->prepare($sql);
        $result =  $requete->execute([$name , $email , $subject , $content]);

        echo $result;

    }else{
        echo "les informtion renseigne  sont vide";
    }
    
}else{
    echo "veuillex renseigne vos information ";
}