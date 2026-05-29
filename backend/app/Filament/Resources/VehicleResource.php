<?php

namespace App\Filament\Resources;

use App\Filament\Resources\VehicleResource\Pages;
use App\Models\Vehicle;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class VehicleResource extends Resource
{
    protected static ?string $model = Vehicle::class;
    protected static ?string $navigationIcon = 'heroicon-o-truck';
    protected static ?string $navigationLabel = 'Kendaraan';
    protected static ?int $navigationSort = 3;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Info Kendaraan')->schema([
                Forms\Components\Select::make('showroom_id')
                    ->relationship('showroom', 'name')->required()->preload(),
                Forms\Components\Select::make('category_id')
                    ->relationship('category', 'name')->required()->preload(),
                Forms\Components\TextInput::make('name')->required(),
                Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true),
                Forms\Components\TextInput::make('brand')->required(),
                Forms\Components\TextInput::make('model')->required(),
                Forms\Components\TextInput::make('year')->numeric()->required(),
            ])->columns(2),

            Forms\Components\Section::make('Spesifikasi')->schema([
                Forms\Components\Select::make('transmission')
                    ->options(['manual' => 'Manual', 'automatic' => 'Automatic']),
                Forms\Components\Select::make('fuel_type')
                    ->options(['bensin' => 'Bensin', 'diesel' => 'Diesel', 'electric' => 'Electric', 'hybrid' => 'Hybrid']),
                Forms\Components\TextInput::make('color'),
                Forms\Components\TextInput::make('mileage')->numeric()->suffix('km'),
                Forms\Components\TextInput::make('price')->numeric()->required()->prefix('Rp'),
                Forms\Components\Select::make('condition')
                    ->options(['baru' => 'Baru', 'bekas' => 'Bekas'])->default('bekas'),
            ])->columns(3),

            Forms\Components\Section::make('Detail')->schema([
                Forms\Components\RichEditor::make('description'),
                Forms\Components\TextInput::make('youtube_url')
                    ->label('Link YouTube')
                    ->url()
                    ->placeholder('https://www.youtube.com/watch?v=...')
                    ->helperText('Paste link video YouTube kendaraan'),
                Forms\Components\Toggle::make('is_featured')->label('Tampilkan di Featured'),
                Forms\Components\Toggle::make('is_sold')->label('Sudah Terjual'),
            ]),

            Forms\Components\Section::make('Gambar')->schema([
                Forms\Components\Repeater::make('images')
                    ->relationship()
                    ->schema([
                        Forms\Components\FileUpload::make('image_path')
                            ->image()->directory('vehicles')->required(),
                        Forms\Components\Toggle::make('is_primary')->label('Foto Utama'),
                        Forms\Components\TextInput::make('sort_order')->numeric()->default(0),
                    ])->columns(3),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('showroom.name')->sortable(),
                Tables\Columns\TextColumn::make('brand')->searchable(),
                Tables\Columns\TextColumn::make('year')->sortable(),
                Tables\Columns\TextColumn::make('price')->money('IDR')->sortable(),
                Tables\Columns\IconColumn::make('is_featured')->boolean(),
                Tables\Columns\IconColumn::make('is_sold')->boolean()->label('Terjual'),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('showroom_id')
                    ->relationship('showroom', 'name')->label('Showroom'),
                Tables\Filters\SelectFilter::make('condition')
                    ->options(['baru' => 'Baru', 'bekas' => 'Bekas']),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListVehicles::route('/'),
            'create' => Pages\CreateVehicle::route('/create'),
            'edit' => Pages\EditVehicle::route('/{record}/edit'),
        ];
    }
}
