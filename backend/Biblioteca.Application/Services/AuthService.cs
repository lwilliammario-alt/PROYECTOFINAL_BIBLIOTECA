using Biblioteca.Application.Helpers;
using Biblioteca.Application.Interfaces;
using Biblioteca.Domain.Entities;

namespace Biblioteca.Application.Services;

public class AuthService
{
    private readonly IUsuarioRepository _usuarioRepository;
    private readonly JwtHelper _jwtHelper;

    public AuthService(
        IUsuarioRepository usuarioRepository,
        JwtHelper jwtHelper)
    {
        _usuarioRepository = usuarioRepository;
        _jwtHelper = jwtHelper;
    }

    public object Login(string codigo, string password)
    {
        var usuario = _usuarioRepository.GetByCodigo(codigo);

        if (usuario == null)
        {
            return new
            {
                Success = false,
                Message = "Usuario no encontrado"
            };
        }

        bool passwordCorrecta = BCrypt.Net.BCrypt.Verify(password, usuario.Password);

        if (!passwordCorrecta)
        {
            return new
            {
                Success = false,
                Message = "Contraseña incorrecta"
            };
        }

        var token = _jwtHelper.GenerateToken(usuario);

        return new
        {
            Success = true,
            Token = token,
            Id = usuario.Id,
            Nombre = usuario.Nombre,
            Codigo = usuario.Codigo,
            Rol = usuario.Rol
        };
    }

    public object Register(string nombre, string codigo, string password)
    {
        var usuarioExistente = _usuarioRepository.GetByCodigo(codigo);

        if (usuarioExistente != null)
        {
            return new
            {
                Success = false,
                Message = "El código ya existe"
            };
        }

        var usuario = new Usuario
        {
            Id = Guid.NewGuid(),
            Nombre = nombre,
            Codigo = codigo,
            Password = BCrypt.Net.BCrypt.HashPassword(password),
            Rol = "Estudiante"
        };

        _usuarioRepository.Add(usuario);

        return new
        {
            Success = true,
            Message = "Usuario registrado correctamente"
        };
    }

    public object CambiarPassword(Guid usuarioId, string passwordNueva)
    {
        string passwordHasheada = BCrypt.Net.BCrypt.HashPassword(passwordNueva);
        _usuarioRepository.CambiarPassword(usuarioId, passwordHasheada);

        return new
        {
            Success = true,
            Message = "Contraseña actualizada correctamente"
        };
    }
}