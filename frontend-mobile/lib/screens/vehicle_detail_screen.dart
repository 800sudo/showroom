import 'package:flutter/material.dart';
import 'package:cached_network_image/cached_network_image.dart';
import 'package:url_launcher/url_launcher.dart';
import '../models/models.dart';
import '../services/api_service.dart';

class VehicleDetailScreen extends StatefulWidget {
  final String slug;

  const VehicleDetailScreen({super.key, required this.slug});

  @override
  State<VehicleDetailScreen> createState() => _VehicleDetailScreenState();
}

class _VehicleDetailScreenState extends State<VehicleDetailScreen> {
  Vehicle? _vehicle;
  Showroom? _showroom;
  bool _loading = true;
  int _currentImage = 0;

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    try {
      final results = await Future.wait([
        ApiService.getVehicleDetail(widget.slug),
        ApiService.getShowroom(),
      ]);
      setState(() {
        _vehicle = results[0] as Vehicle;
        _showroom = results[1] as Showroom;
        _loading = false;
      });
    } catch (e) {
      setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }
    if (_vehicle == null) {
      return Scaffold(appBar: AppBar(), body: const Center(child: Text('Kendaraan tidak ditemukan')));
    }

    final vehicle = _vehicle!;
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          // Image Gallery
          SliverAppBar(
            expandedHeight: 300,
            pinned: true,
            flexibleSpace: FlexibleSpaceBar(
              background: vehicle.images.isNotEmpty
                  ? GestureDetector(
                      onTap: () => _openImageViewer(vehicle.images, _currentImage),
                      child: PageView.builder(
                        itemCount: vehicle.images.length,
                        onPageChanged: (i) => setState(() => _currentImage = i),
                        itemBuilder: (context, index) => CachedNetworkImage(
                          imageUrl: vehicle.images[index].imageUrl,
                          fit: BoxFit.cover,
                        ),
                      ),
                    )
                  : Container(color: Colors.grey[200], child: const Icon(Icons.directions_car, size: 80, color: Colors.grey)),
            ),
          ),

          // Image thumbnails
          if (vehicle.images.length > 1)
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                child: SizedBox(
                  height: 64,
                  child: ListView.builder(
                    scrollDirection: Axis.horizontal,
                    itemCount: vehicle.images.length,
                    itemBuilder: (context, i) => GestureDetector(
                      onTap: () => _openImageViewer(vehicle.images, i),
                      child: Container(
                        width: 64, height: 64,
                        margin: const EdgeInsets.only(right: 8),
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(10),
                          border: Border.all(
                            color: _currentImage == i ? Theme.of(context).colorScheme.primary : Colors.grey[300]!,
                            width: _currentImage == i ? 2 : 1,
                          ),
                        ),
                        child: ClipRRect(
                          borderRadius: BorderRadius.circular(9),
                          child: CachedNetworkImage(imageUrl: vehicle.images[i].imageUrl, fit: BoxFit.cover),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),

          // Content
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Category badge
                  if (vehicle.category != null)
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                      decoration: BoxDecoration(
                        color: Theme.of(context).colorScheme.primary.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(vehicle.category!.name,
                          style: TextStyle(color: Theme.of(context).colorScheme.primary, fontSize: 12, fontWeight: FontWeight.w600)),
                    ),

                  const SizedBox(height: 12),
                  Text(vehicle.name, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 4),
                  Text('${vehicle.brand} • ${vehicle.model} • ${vehicle.year}',
                      style: TextStyle(fontSize: 15, color: Colors.grey[600])),

                  const SizedBox(height: 16),
                  Text(_formatPrice(vehicle.price),
                      style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: Theme.of(context).colorScheme.primary)),

                  const SizedBox(height: 24),

                  // Specs Grid
                  _buildSpecsGrid(vehicle),

                  // Description
                  if (vehicle.description != null && vehicle.description!.isNotEmpty) ...[
                    const SizedBox(height: 24),
                    const Text('Deskripsi', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 8),
                    Text(vehicle.description!.replaceAll(RegExp(r'<[^>]*>'), ''),
                        style: TextStyle(fontSize: 14, color: Colors.grey[700], height: 1.6)),
                  ],

                  // YouTube Video
                  if (vehicle.youtubeUrl != null && vehicle.youtubeId != null) ...[
                    const SizedBox(height: 24),
                    const Text('Video', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 8),
                    GestureDetector(
                      onTap: () => _openYoutube(vehicle.youtubeUrl!),
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(16),
                        child: Stack(
                          alignment: Alignment.center,
                          children: [
                            CachedNetworkImage(
                              imageUrl: 'https://img.youtube.com/vi/${vehicle.youtubeId}/hqdefault.jpg',
                              height: 200,
                              width: double.infinity,
                              fit: BoxFit.cover,
                            ),
                            Container(
                              width: 60, height: 60,
                              decoration: BoxDecoration(
                                color: Colors.red,
                                borderRadius: BorderRadius.circular(30),
                              ),
                              child: const Icon(Icons.play_arrow, color: Colors.white, size: 36),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],

                  const SizedBox(height: 100),
                ],
              ),
            ),
          ),
        ],
      ),

      // Bottom CTA
      bottomNavigationBar: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 10, offset: const Offset(0, -2))],
        ),
        child: SafeArea(
          child: Row(
            children: [
              Expanded(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Harga', style: TextStyle(fontSize: 12, color: Colors.grey)),
                    Text(_formatPrice(vehicle.price),
                        style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Theme.of(context).colorScheme.primary)),
                  ],
                ),
              ),
              ElevatedButton.icon(
                onPressed: _openWhatsApp,
                icon: const Icon(Icons.chat, color: Colors.white),
                label: const Text('Hubungi', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF25D366),
                  padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSpecsGrid(Vehicle vehicle) {
    final specs = <Map<String, dynamic>>[];
    if (vehicle.transmission != null) specs.add({'icon': Icons.settings, 'label': 'Transmisi', 'value': vehicle.transmission!});
    if (vehicle.fuelType != null) specs.add({'icon': Icons.local_gas_station, 'label': 'Bahan Bakar', 'value': vehicle.fuelType!});
    if (vehicle.mileage != null) specs.add({'icon': Icons.speed, 'label': 'Kilometer', 'value': '${vehicle.mileage!.toString()} km'});
    if (vehicle.color != null) specs.add({'icon': Icons.palette, 'label': 'Warna', 'value': vehicle.color!});
    specs.add({'icon': Icons.calendar_today, 'label': 'Tahun', 'value': vehicle.year.toString()});
    specs.add({'icon': Icons.verified, 'label': 'Kondisi', 'value': vehicle.condition == 'baru' ? 'Baru' : 'Bekas'});

    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 3, childAspectRatio: 1.1, crossAxisSpacing: 10, mainAxisSpacing: 10,
      ),
      itemCount: specs.length,
      itemBuilder: (context, index) {
        final spec = specs[index];
        return Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: Colors.grey[50],
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: Colors.grey[200]!),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(spec['icon'] as IconData, size: 22, color: Theme.of(context).colorScheme.primary),
              const SizedBox(height: 6),
              Text(spec['label'], style: TextStyle(fontSize: 10, color: Colors.grey[500])),
              const SizedBox(height: 2),
              Text(spec['value'], style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
                  textAlign: TextAlign.center, maxLines: 1, overflow: TextOverflow.ellipsis),
            ],
          ),
        );
      },
    );
  }

  String _formatPrice(double price) {
    if (price >= 1000000000) return 'Rp ${(price / 1000000000).toStringAsFixed(1)} Miliar';
    if (price >= 1000000) return 'Rp ${(price / 1000000).toStringAsFixed(0)} Juta';
    return 'Rp ${price.toStringAsFixed(0)}';
  }

  void _openImageViewer(List<VehicleImage> images, int initialIndex) {
    Navigator.push(context, MaterialPageRoute(
      builder: (_) => _FullScreenGallery(images: images, initialIndex: initialIndex),
    ));
  }

  void _openWhatsApp() async {
    final msg = 'Halo, saya tertarik dengan ${_vehicle!.name} (${_formatPrice(_vehicle!.price)})';
    final url = 'https://wa.me/${_showroom?.whatsapp ?? ''}?text=${Uri.encodeComponent(msg)}';
    if (await canLaunchUrl(Uri.parse(url))) {
      await launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
    }
  }

  void _openYoutube(String url) async {
    if (await canLaunchUrl(Uri.parse(url))) {
      await launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
    }
  }
}


class _FullScreenGallery extends StatefulWidget {
  final List<VehicleImage> images;
  final int initialIndex;

  const _FullScreenGallery({required this.images, required this.initialIndex});

  @override
  State<_FullScreenGallery> createState() => _FullScreenGalleryState();
}

class _FullScreenGalleryState extends State<_FullScreenGallery> {
  late PageController _controller;
  late int _current;

  @override
  void initState() {
    super.initState();
    _current = widget.initialIndex;
    _controller = PageController(initialPage: widget.initialIndex);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.black,
      appBar: AppBar(
        backgroundColor: Colors.black,
        foregroundColor: Colors.white,
        title: Text('${_current + 1} / ${widget.images.length}', style: const TextStyle(fontSize: 14)),
        centerTitle: true,
      ),
      body: PageView.builder(
        controller: _controller,
        itemCount: widget.images.length,
        onPageChanged: (i) => setState(() => _current = i),
        itemBuilder: (context, index) => InteractiveViewer(
          minScale: 0.5,
          maxScale: 4.0,
          child: Center(
            child: CachedNetworkImage(
              imageUrl: widget.images[index].imageUrl,
              fit: BoxFit.contain,
            ),
          ),
        ),
      ),
    );
  }
}
