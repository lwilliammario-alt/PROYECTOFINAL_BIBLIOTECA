using Microsoft.AspNetCore.Mvc;
using Biblioteca.Application.Services;
using Biblioteca.Application.Interfaces;

namespace Biblioteca.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsuariosController : ControllerBase
{
    private readonly AuthService _authService;
    private readonly IUsuarioRepository _usuarioRepository;

    public UsuariosController(AuthService authService, IUsuarioRepository usuarioRepository)
    {
        _authService = authService;
        _usuarioRepository = usuarioRepository;
    }

    [HttpGet("{id}")]
    public IActionResult ObtenerPerfil(Guid id)
    {
        var perfil = _usuarioRepository.ObtenerPerfil(id);
        if (perfil == null)
        {
            return NotFound(new { success = false, message = "Perfil no encontrado" });
        }
        return Ok(perfil);
    }

    [HttpPost("cambiar-password")]
    public IActionResult CambiarPassword([FromBody] CambiarPasswordRequest request)
    {
        var resultado = _authService.CambiarPassword(request.UsuarioId, request.PasswordNueva);
        return Ok(resultado);
    }
}

public class CambiarPasswordRequest
{
    public Guid UsuarioId { get; set; }
    public string PasswordNueva { get; set; } = string.Empty;
}