<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreIngradientRequest;
use App\Http\Requests\UpdateIngradientRequest;
use App\Models\Ingradient;
use App\Http\Resources\IngradientResource;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IngradientController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Ingradient::query()->orderFromRequest($request);
        $search = $request->input('q');

        if($search)
        {
            $query->where('name','like',"%{$search}%");
        }



        return Inertia::render('ingradients/index',[
            'q' => $search,
            'collection' => IngradientResource::collection($query->paginate(10)->withQueryString()),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreIngradientRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Ingradient $ingradient)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Ingradient $ingradient)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateIngradientRequest $request, Ingradient $ingradient)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Ingradient $ingradient)
    {
        return to_route('ingradients.index')->with('success','Ingradient deleted successfully');
    }
}
