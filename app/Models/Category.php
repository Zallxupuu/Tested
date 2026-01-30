<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $fillable = ['ket_kategori'];

    function aspiration(){
        return $this->hasMany(Aspiration::class, 'categories_id');
    }
}
