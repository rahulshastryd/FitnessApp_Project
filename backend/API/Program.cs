using API.Security;
using Data.Persistance;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.EntityFrameworkCore;
using Core.Interfaces;
using Core.Entities;
using Data.Repositories;
using Core.Services;
using Microsoft.OpenApi;
using Scalar.AspNetCore;

namespace API
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
            builder.Services.AddAuthentication(options =>
            {
                options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(options =>
            {
                options.Authority = "http://localhost:8080/realms/EnigmaEraMedia";
                options.Audience = "fitness-app-backend";
                options.RequireHttpsMetadata = false;
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateAudience = true,
                    ValidateIssuer = true,
                    ValidAudience = "fitness-app-backend",
                    RoleClaimType = "roles",
                    NameClaimType = "preferred_username",
                    ValidIssuer = "http://localhost:8080/realms/EnigmaEraMedia"
                };
            }).Services.AddTransient<IClaimsTransformation, KeycloakRoleClaimsTransformation>();

            builder.Services.AddScoped<IRepository<User>, UserRepository>();
            builder.Services.AddScoped<UserService>();
            builder.Services.AddScoped<IRepository<ProgramSession>, ProgramSessionRepository>();
            builder.Services.AddScoped<ProgramSessionService>();
            builder.Services.AddScoped<IBookingRepository, BookingRepository>();
            builder.Services.AddScoped<BookingService>();
            builder.Services.AddScoped<ITrainerRepository, TrainerRepository>();
            builder.Services.AddScoped<TrainerService>();


            builder.Services.AddDbContext<FitnessAppDbContext>(options =>
                    options.UseNpgsql(builder.Configuration.GetConnectionString("PostgresConnection")));

            // Configure CORS
            var allowedOrigins = "_allowedOrigins";
            builder.Services.AddCors(options =>
            {
                options.AddPolicy(name: allowedOrigins,
                    policy =>
                    {
                        policy.WithOrigins("http://localhost:4200") // Adjust to your Angular frontend URL
                              .AllowAnyHeader()
                              .AllowAnyMethod()
                              .AllowCredentials(); // Required if using authentication
                    });
            });


            builder.Services.AddAuthorization();
            builder.Services.AddControllers();
            builder.Services.AddOpenApi();

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
                app.UseSwaggerUI(options =>
                {
                    options.SwaggerEndpoint("/openapi/v1.json", "Fitness API");
                });
                app.MapScalarApiReference();
            }

            // Enable CORS
            app.UseCors(allowedOrigins);

            app.UseHttpsRedirection();

            app.UseHttpsRedirection();

            app.UseAuthentication();
            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
