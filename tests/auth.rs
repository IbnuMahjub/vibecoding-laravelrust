use app::models::User;
use app::seeders;
use laravel::model::create;
use laravel::testing::prelude::*;
use serde_json::json;

#[laravel::test]
async fn guests_are_redirected_to_login_from_the_dashboard(app: Application) {
    app.get("/dashboard").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn guests_can_view_the_login_page(app: Application) {
    app.get("/login").await.assert_inertia().component("Auth/Login");
}

#[laravel::test]
async fn users_can_log_in_and_log_out(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "password" }).await?;
    let login = app
        .post("/login")
        .form([("email", user.email.as_str()), ("password", "password")])
        .await;

    login.assert_redirect_to("/dashboard").assert_authenticated_as(&user);

    let logout = app.post("/logout").with_cookies_from(&login).await;

    logout.assert_redirect_to("/login").assert_guest();

    app.get("/dashboard")
        .with_cookies_from(&logout)
        .await
        .assert_redirect_to("/login");

    Ok(())
}

#[laravel::test]
async fn invalid_credentials_do_not_authenticate(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "password" }).await?;

    app.post("/login")
        .from("/login")
        .form([("email", user.email.as_str()), ("password", "wrong")])
        .await
        .assert_redirect_back_with_errors(&["email"])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn the_database_seeder_creates_the_super_admin(app: Application) -> laravel::Result<()> {
    app.seed(seeders::database).await;
    app.assert_database_has(
        "users",
        json!({
            "email": "mrxnunu@gmail.com",
            "is_super_admin": true,
        }),
    )
    .await;

    let login = app
        .post("/login")
        .form([("email", "mrxnunu@gmail.com"), ("password", "030602")])
        .await;

    login.assert_redirect_to("/dashboard").assert_authenticated();

    app.get("/dashboard")
        .with_cookies_from(&login)
        .await
        .assert_inertia()
        .component("Dashboard")
        .equals("isSuperAdmin", true);

    Ok(())
}
