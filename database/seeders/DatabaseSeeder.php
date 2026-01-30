<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // ========== 1. BUAT ADMIN ==========
        User::create([
            'name' => 'Admin Sekolah',
            'email' => 'admin@school.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'nisn' => null,
            'kelas' => null
        ]);

        echo "✅ Admin created: admin@school.com / password\n";

        // ========== 2. BUAT SISWA ==========
        $students = [
            [
                'name' => 'Budi Santoso',
                'email' => 'budi@student.com',
                'password' => Hash::make('password'),
                'role' => 'siswa',
                'nisn' => '2024001',
                'kelas' => 'XII RPL 1'
            ],
            [
                'name' => 'Siti Nurhaliza',
                'email' => 'siti@student.com',
                'password' => Hash::make('password'),
                'role' => 'siswa',
                'nisn' => '2024002',
                'kelas' => 'XII RPL 1'
            ],
            [
                'name' => 'Ahmad Fauzi',
                'email' => 'ahmad@student.com',
                'password' => Hash::make('password'),
                'role' => 'siswa',
                'nisn' => '2024003',
                'kelas' => 'XII RPL 2'
            ],
        ];

        foreach ($students as $student) {
            User::create($student);
        }

        echo "✅ Created " . count($students) . " students\n";

        // ========== 3. BUAT KATEGORI ==========
        $categories = [
            'Ruang Kelas',
            'Toilet',
            'Kantin',
            'Laboratorium',
            'Perpustakaan',
            'Lapangan Olahraga',
            'Mushola',
            'Parkir',
        ];

        foreach ($categories as $category) {
            Category::create(['ket_kategori' => $category]);
        }

        echo "✅ Created " . count($categories) . " categories\n";

        echo "\n🎉 Seeding completed!\n";
        echo "\n📋 Login Credentials:\n";
        echo "Admin: admin@school.com / password\n";
        echo "Siswa 1: budi@student.com / password\n";
        echo "Siswa 2: siti@student.com / password\n";
        echo "Siswa 3: ahmad@student.com / password\n";
    }
}
