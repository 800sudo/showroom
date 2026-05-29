import '../config/app_config.dart';

class Showroom {
  final int id;
  final String name;
  final String slug;
  final String? description;
  final String? logo;
  final String? address;
  final String? phone;
  final String? whatsapp;
  final String? email;
  final String? instagram;
  final String primaryColor;

  Showroom({
    required this.id, required this.name, required this.slug,
    this.description, this.logo, this.address, this.phone,
    this.whatsapp, this.email, this.instagram, this.primaryColor = '#1e40af',
  });

  factory Showroom.fromJson(Map<String, dynamic> json) => Showroom(
    id: json['id'], name: json['name'], slug: json['slug'],
    description: json['description'], logo: json['logo'],
    address: json['address'], phone: json['phone'],
    whatsapp: json['whatsapp'], email: json['email'],
    instagram: json['instagram'], primaryColor: json['primary_color'] ?? '#1e40af',
  );
}

class Category {
  final int id;
  final String name;
  final String slug;
  final int vehiclesCount;

  Category({required this.id, required this.name, required this.slug, this.vehiclesCount = 0});

  factory Category.fromJson(Map<String, dynamic> json) => Category(
    id: json['id'], name: json['name'], slug: json['slug'],
    vehiclesCount: json['vehicles_count'] ?? 0,
  );
}

class Vehicle {
  final int id;
  final String name;
  final String slug;
  final String brand;
  final String model;
  final int year;
  final String? transmission;
  final String? fuelType;
  final String? color;
  final int? mileage;
  final double price;
  final String? description;
  final String? youtubeUrl;
  final String condition;
  final bool isFeatured;
  final List<VehicleImage> images;
  final Category? category;

  Vehicle({
    required this.id, required this.name, required this.slug,
    required this.brand, required this.model, required this.year,
    this.transmission, this.fuelType, this.color, this.mileage,
    required this.price, this.description, this.youtubeUrl, this.condition = 'bekas',
    this.isFeatured = false, this.images = const [], this.category,
  });

  factory Vehicle.fromJson(Map<String, dynamic> json) => Vehicle(
    id: json['id'], name: json['name'], slug: json['slug'],
    brand: json['brand'], model: json['model'], year: json['year'],
    transmission: json['transmission'], fuelType: json['fuel_type'],
    color: json['color'], mileage: json['mileage'],
    price: double.parse(json['price'].toString()),
    description: json['description'], youtubeUrl: json['youtube_url'],
    condition: json['condition'] ?? 'bekas',
    isFeatured: json['is_featured'] ?? false,
    images: (json['images'] as List?)?.map((e) => VehicleImage.fromJson(e)).toList() ?? [],
    category: json['category'] != null ? Category.fromJson(json['category']) : null,
  );

  String get primaryImageUrl => images.isNotEmpty ? images.first.imageUrl : '';

  String? get youtubeId {
    if (youtubeUrl == null) return null;
    final match = RegExp(r'(?:youtu\.be/|youtube\.com/(?:watch\?v=|embed/|shorts/))([^&?\s]+)').firstMatch(youtubeUrl!);
    return match?.group(1);
  }
}

class VehicleImage {
  final int id;
  final String imagePath;
  final bool isPrimary;

  VehicleImage({required this.id, required this.imagePath, this.isPrimary = false});

  factory VehicleImage.fromJson(Map<String, dynamic> json) => VehicleImage(
    id: json['id'], imagePath: json['image_path'], isPrimary: json['is_primary'] ?? false,
  );

  String get imageUrl {
    if (imagePath.startsWith('http')) return imagePath;
    return '${AppConfig.storageUrl}/$imagePath';
  }
}

class Banner {
  final int id;
  final String? title;
  final String? subtitle;
  final String imagePath;

  Banner({required this.id, this.title, this.subtitle, required this.imagePath});

  factory Banner.fromJson(Map<String, dynamic> json) => Banner(
    id: json['id'], title: json['title'], subtitle: json['subtitle'],
    imagePath: json['image_path'],
  );

  String get imageUrl {
    if (imagePath.startsWith('http')) return imagePath;
    return '${AppConfig.storageUrl}/$imagePath';
  }
}
