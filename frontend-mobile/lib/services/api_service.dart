import 'dart:convert';
import 'package:http/http.dart' as http;
import '../config/app_config.dart';
import '../models/models.dart';

class ApiService {
  static Future<Showroom> getShowroom() async {
    final res = await http.get(Uri.parse('${AppConfig.showroomUrl}/'));
    if (res.statusCode == 200) {
      return Showroom.fromJson(jsonDecode(res.body)['data']);
    }
    throw Exception('Failed to load showroom');
  }

  static Future<List<Banner>> getBanners() async {
    final res = await http.get(Uri.parse('${AppConfig.showroomUrl}/banners'));
    if (res.statusCode == 200) {
      final list = jsonDecode(res.body)['data'] as List;
      return list.map((e) => Banner.fromJson(e)).toList();
    }
    throw Exception('Failed to load banners');
  }

  static Future<List<Category>> getCategories() async {
    final res = await http.get(Uri.parse('${AppConfig.showroomUrl}/categories'));
    if (res.statusCode == 200) {
      final list = jsonDecode(res.body)['data'] as List;
      return list.map((e) => Category.fromJson(e)).toList();
    }
    throw Exception('Failed to load categories');
  }

  static Future<List<Vehicle>> getVehicles({String? category, String? search, bool? featured}) async {
    final params = <String, String>{};
    if (category != null) params['category'] = category;
    if (search != null) params['search'] = search;
    if (featured == true) params['featured'] = '1';
    params['per_page'] = '20';

    final uri = Uri.parse('${AppConfig.showroomUrl}/vehicles').replace(queryParameters: params);
    final res = await http.get(uri);
    if (res.statusCode == 200) {
      final list = jsonDecode(res.body)['data'] as List;
      return list.map((e) => Vehicle.fromJson(e)).toList();
    }
    throw Exception('Failed to load vehicles');
  }

  static Future<Vehicle> getVehicleDetail(String slug) async {
    final res = await http.get(Uri.parse('${AppConfig.showroomUrl}/vehicles/$slug'));
    if (res.statusCode == 200) {
      return Vehicle.fromJson(jsonDecode(res.body)['data']);
    }
    throw Exception('Failed to load vehicle');
  }
}
