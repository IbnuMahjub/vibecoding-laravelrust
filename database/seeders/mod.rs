use laravel::db::seeder;
use laravel::model::create;

use crate::models::User;

const SUPER_ADMIN_EMAIL: &str = "mrxnunu@gmail.com";
const SUPER_ADMIN_PASSWORD: &str = "030602";

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    User::update_or_create(
        User::email.eq(SUPER_ADMIN_EMAIL),
        create!(User::factory() {
            email: SUPER_ADMIN_EMAIL,
            password: SUPER_ADMIN_PASSWORD,
            is_super_admin: true,
        }),
    )
    .await?;

    Ok(())
}
