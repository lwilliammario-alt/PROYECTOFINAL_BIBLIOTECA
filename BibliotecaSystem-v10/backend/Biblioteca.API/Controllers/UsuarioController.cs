using Biblioteca.Application.DTOs.Usuario;
using Biblioteca.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Biblioteca.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UsuarioController : ControllerBase
{
    private readonly IUsuarioRepository _repository;

    public UsuarioController(IUsuarioRepository repository)
    {
        _repository = repository;
    }

    [HttpGet("perfil/{id}")]
    public IActionResult Perfil(Guid id)
    {
        var perfil = _repository.ObtenerPerfil(id);

        if (perfil == null)
            return NotFound("Usuario no encontrado");

        return Ok(perfil);
    }

    [HttpPut("password")]
    public IActionResult CambiarPassword(
        CambiarPasswordRequest request)
    {
        _repository.CambiarPassword(
            request.UsuarioId,
            request.PasswordNueva);

        return Ok("Contraseña actualizada");
    }
}