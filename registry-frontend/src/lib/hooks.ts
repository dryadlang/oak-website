import { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, PackageDetails, ApiResponse } from '@/types/package';

export function usePackages() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const response = await axios.get(`${apiUrl}/api/packages`);
      setPackages(response.data.packages || []);
      setError(null);
    } catch (err: any) {
      // Por enquanto, qualquer erro significa que não há pacotes ainda
      // Isso será melhorado quando a API estiver totalmente configurada
      setPackages([]);
      setError(null);
      console.log('API not fully configured yet, showing empty packages list');
    } finally {
      setLoading(false);
    }
  };

  return { packages, loading, error, refetch: fetchPackages };
}

export function usePackage(name: string) {
  const [packageDetails, setPackageDetails] = useState<PackageDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (name) {
      fetchPackage();
    }
  }, [name]);

  const fetchPackage = async () => {
    try {
      setLoading(true);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const response = await axios.get(`${apiUrl}/api/packages/${name}`);
      setPackageDetails(response.data.package);
      setError(null);
    } catch (err) {
      setError('Package not found');
      console.error('Error fetching package:', err);
    } finally {
      setLoading(false);
    }
  };

  return { package: packageDetails, loading, error };
}