using Microsoft.AspNetCore.Authentication;
using System.Security.Claims;

namespace API.Security
{
    public class KeycloakRoleClaimsTransformation : IClaimsTransformation
    {
        public Task<ClaimsPrincipal> TransformAsync(ClaimsPrincipal principal)
        {
            var identity = (ClaimsIdentity)principal.Identity;

            var realmAccess = principal.Claims.FirstOrDefault(c => c.Type == "realm_access")?.Value;
            if (realmAccess != null)
            {
                var roles = System.Text.Json.JsonDocument.Parse(realmAccess)
                            .RootElement.GetProperty("roles")
                            .EnumerateArray()
                            .Select(r => r.GetString());

                foreach (var role in roles)
                {
                    if (!identity.HasClaim(c => c.Type == "roles" && c.Value == role))
                    {
                        identity.AddClaim(new Claim("roles", role));
                    }
                }
            }

            return Task.FromResult(principal);
        }
    }
}
