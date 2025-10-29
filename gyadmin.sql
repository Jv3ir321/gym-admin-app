CREATE TABLE IF NOT EXISTS USUARIOS (
    id_usuario int(10) primary key not null,
    nombre_usuario varchar(40) not null,
    mail_usuario varchar(40) not null ,
    pass_usuario varchar(255) not null,
    fecha_registro datetime default current_timestamp(),
    rol_usuario varchar(25) not null
)